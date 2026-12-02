import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  where,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../firebase';

export type QuoteType = 'atacado_simulador' | 'produto_catalogo' | 'contato';
export type QuoteStatus = 'salva' | 'enviada_whatsapp' | 'atendida';

export type SiteMediaSlotId =
  | 'hero_unidade'
  | 'historia_posto_mata'
  | 'insta_1'
  | 'insta_2'
  | 'insta_3'
  | 'insta_4'
  | 'loja_self_service'
  | 'loja_self_service_2'
  | 'loja_teixeira'
  | 'loja_teixeira_2'
  | 'loja_turmalina'
  | 'loja_turmalina_2'
  | 'fabrica_propria'
  | 'fabrica_2'
  | 'fabrica_3'
  | 'extra_1'
  | 'extra_2'
  | 'extra_3'
  | 'extra_4'
  | 'extra_5'
  | 'extra_6';

export const EXTRA_MEDIA_SLOTS: SiteMediaSlotId[] = [
  'extra_1',
  'extra_2',
  'extra_3',
  'extra_4',
  'extra_5',
  'extra_6',
];

export const SITE_MEDIA_SLOTS: SiteMediaSlotId[] = [
  'hero_unidade',
  'historia_posto_mata',
  'insta_1',
  'insta_2',
  'insta_3',
  'insta_4',
  'loja_self_service',
  'loja_self_service_2',
  'loja_teixeira',
  'loja_teixeira_2',
  'loja_turmalina',
  'loja_turmalina_2',
  'fabrica_propria',
  'fabrica_2',
  'fabrica_3',
  ...EXTRA_MEDIA_SLOTS,
];

export interface SiteMediaRecord {
  slotId: SiteMediaSlotId;
  imageUrl: string;
  title?: string;
  caption?: string;
  posX?: number;
  posY?: number;
  updatedBy: string;
  updatedAt?: Timestamp | null;
}

export type SiteMediaMap = Partial<Record<SiteMediaSlotId, SiteMediaRecord>>;

export interface QuoteRecord {
  id: string;
  userId: string;
  customerName: string;
  customerEmail: string;
  quoteType: QuoteType;
  title: string;
  packageType?: string;
  containerType?: 'copo' | 'garrafinha';
  containerSizeMl?: 300 | 500 | 700;
  boxesQuantity?: number;
  estimatedProfitBrl?: number;
  notes: string;
  status: QuoteStatus;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export interface CreateQuoteInput {
  quoteType: QuoteType;
  title: string;
  packageType?: string;
  containerType?: 'copo' | 'garrafinha';
  containerSizeMl?: 300 | 500 | 700;
  boxesQuantity?: number;
  estimatedProfitBrl?: number;
  notes?: string;
  status?: 'salva' | 'enviada_whatsapp';
}

interface FirebaseContextValue {
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  quotes: QuoteRecord[];
  loadingQuotes: boolean;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  siteMedia: SiteMediaMap;
  signInWithGoogle: () => Promise<User | null>;
  signOutUser: () => Promise<void>;
  saveQuote: (input: CreateQuoteInput) => Promise<string | null>;
  updateQuoteStatus: (quoteId: string, status: QuoteStatus) => Promise<void>;
  deleteQuote: (quoteId: string) => Promise<void>;
}

const ADMIN_EMAIL = 'pedrolucasterminal@gmail.com';

const FirebaseContext = createContext<FirebaseContextValue | undefined>(undefined);

function clampString(val: string | undefined, maxLen: number): string {
  return (val ?? '').trim().slice(0, maxLen);
}

export const FirebaseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [quotes, setQuotes] = useState<QuoteRecord[]>([]);
  const [loadingQuotes, setLoadingQuotes] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [siteMedia, setSiteMedia] = useState<SiteMediaMap>({});

  const isAdmin = Boolean(
    user?.email && user.email.toLowerCase() === ADMIN_EMAIL && user.emailVerified
  );

  // Upsert user profile in /users/{uid} upon sign-in
  const syncUserProfile = async (firebaseUser: User) => {
    if (!firebaseUser.emailVerified || !firebaseUser.email) return;
    const userPath = `users/${firebaseUser.uid}`;
    const userRef = doc(db, 'users', firebaseUser.uid);

    try {
      const snap = await getDoc(userRef);
      const displayName = clampString(
        firebaseUser.displayName || firebaseUser.email.split('@')[0] || 'Cliente Speed Açaí',
        100
      );
      const email = clampString(firebaseUser.email, 150);

      if (!snap.exists()) {
        await setDoc(userRef, {
          uid: firebaseUser.uid,
          displayName,
          email,
          role: 'customer',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } else {
        await updateDoc(userRef, {
          displayName,
          email,
          updatedAt: serverTimestamp(),
        });
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, userPath);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
      if (currentUser) {
        void syncUserProfile(currentUser).catch((err) => {
          console.error('Profile sync warning:', err);
        });
      } else {
        setQuotes([]);
      }
    });
    return () => unsubscribe();
  }, []);

  // Load public showcase siteMedia slots directly by doc ID
  useEffect(() => {
    let active = true;

    const loadPublicMedia = async () => {
      try {
        const entries = await Promise.all(
          SITE_MEDIA_SLOTS.map(async (slotId) => {
            const snap = await getDoc(doc(db, 'siteMedia', slotId));
            if (!snap.exists()) return [slotId, undefined] as const;
            const data = snap.data();
            const record: SiteMediaRecord = {
              slotId,
              imageUrl: String(data.imageUrl ?? ''),
              title: data.title ? String(data.title) : undefined,
              caption: data.caption ? String(data.caption) : undefined,
              posX: typeof data.posX === 'number' ? data.posX : 50,
              posY: typeof data.posY === 'number' ? data.posY : 50,
              updatedBy: String(data.updatedBy ?? ''),
              updatedAt: data.updatedAt ?? null,
            };
            return [slotId, record] as const;
          })
        );

        if (!active) return;
        const nextMap: SiteMediaMap = {};
        for (const [slotId, record] of entries) {
          if (record && record.imageUrl) {
            nextMap[slotId] = record;
          }
        }
        setSiteMedia(nextMap);
      } catch (error) {
        console.error('SiteMedia initial fetch warning:', error);
      }
    };

    void loadPublicMedia();
    return () => {
      active = false;
    };
  }, []);

  // Attach real-time siteMedia slot listeners when authenticated & verified
  useEffect(() => {
    if (!authReady || !user || !user.emailVerified) {
      return;
    }

    const unsubscribers = SITE_MEDIA_SLOTS.map((slotId) =>
      onSnapshot(
        doc(db, 'siteMedia', slotId),
        (snap) => {
          setSiteMedia((prev) => {
            const next = { ...prev };
            if (!snap.exists()) {
              delete next[slotId];
              return next;
            }
            const data = snap.data();
            next[slotId] = {
              slotId,
              imageUrl: String(data.imageUrl ?? ''),
              title: data.title ? String(data.title) : undefined,
              caption: data.caption ? String(data.caption) : undefined,
              posX: typeof data.posX === 'number' ? data.posX : 50,
              posY: typeof data.posY === 'number' ? data.posY : 50,
              updatedBy: String(data.updatedBy ?? ''),
              updatedAt: data.updatedAt ?? null,
            };
            return next;
          });
        },
        (error) => {
          handleFirestoreError(error, OperationType.GET, `siteMedia/${slotId}`);
        }
      )
    );

    return () => {
      unsubscribers.forEach((unsub) => unsub());
    };
  }, [authReady, user]);

  // Real-time Firestore listener ONLY when auth is ready and user is authenticated & verified
  useEffect(() => {
    if (!authReady || !user || !user.emailVerified) {
      setQuotes([]);
      setLoadingQuotes(false);
      return;
    }

    setLoadingQuotes(true);
    const quotesRef = collection(db, 'quotes');
    const q = isAdmin
      ? query(quotesRef)
      : query(quotesRef, where('userId', '==', user.uid));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const loaded: QuoteRecord[] = snapshot.docs.map((docSnap) => {
          const data = docSnap.data();
          return {
            id: docSnap.id,
            userId: String(data.userId ?? ''),
            customerName: String(data.customerName ?? ''),
            customerEmail: String(data.customerEmail ?? ''),
            quoteType: (data.quoteType as QuoteType) ?? 'atacado_simulador',
            title: String(data.title ?? ''),
            packageType: data.packageType ? String(data.packageType) : undefined,
            containerType: data.containerType as 'copo' | 'garrafinha' | undefined,
            containerSizeMl: data.containerSizeMl as 300 | 500 | 700 | undefined,
            boxesQuantity: typeof data.boxesQuantity === 'number' ? data.boxesQuantity : undefined,
            estimatedProfitBrl:
              typeof data.estimatedProfitBrl === 'number' ? data.estimatedProfitBrl : undefined,
            notes: String(data.notes ?? ''),
            status: (data.status as QuoteStatus) ?? 'salva',
            createdAt: data.createdAt ?? null,
            updatedAt: data.updatedAt ?? null,
          };
        });

        loaded.sort((a, b) => {
          const timeA = a.createdAt?.toMillis?.() ?? 0;
          const timeB = b.createdAt?.toMillis?.() ?? 0;
          return timeB - timeA;
        });

        setQuotes(loaded);
        setLoadingQuotes(false);
      },
      (error) => {
        setLoadingQuotes(false);
        handleFirestoreError(error, OperationType.GET, 'quotes');
      }
    );

    return () => unsubscribe();
  }, [authReady, user, isAdmin]);

  const signInWithGoogle = async (): Promise<User | null> => {
    const result = await signInWithPopup(auth, googleProvider);
    if (result.user) {
      setUser(result.user);
      setAuthReady(true);
      void syncUserProfile(result.user).catch((err) => {
        console.error('Profile sync warning:', err);
      });
    }
    return result.user;
  };

  const signOutUser = async () => {
    await signOut(auth);
    setQuotes([]);
  };

  const saveQuote = async (input: CreateQuoteInput): Promise<string | null> => {
    let activeUser = auth.currentUser;
    if (!activeUser) {
      activeUser = await signInWithGoogle();
    }
    if (!activeUser || !activeUser.email || !activeUser.emailVerified) {
      return null;
    }

    const newQuoteRef = doc(collection(db, 'quotes'));
    const quoteId = newQuoteRef.id;
    const customerName = clampString(
      activeUser.displayName || activeUser.email.split('@')[0] || 'Cliente',
      100
    );
    const customerEmail = clampString(activeUser.email, 150);
    const title = clampString(input.title, 140) || 'Cotação Speed Açaí';
    const notes = clampString(input.notes, 600);

    const payload: Record<string, unknown> = {
      id: quoteId,
      userId: activeUser.uid,
      customerName,
      customerEmail,
      quoteType: input.quoteType,
      title,
      notes,
      status: input.status ?? 'salva',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    if (input.packageType !== undefined) {
      payload.packageType = clampString(input.packageType, 40);
    }
    if (input.containerType !== undefined) {
      payload.containerType = input.containerType;
    }
    if (input.containerSizeMl !== undefined) {
      payload.containerSizeMl = input.containerSizeMl;
    }
    if (input.boxesQuantity !== undefined) {
      const clampedQty = Math.min(500, Math.max(1, Math.round(input.boxesQuantity)));
      payload.boxesQuantity = clampedQty;
    }
    if (input.estimatedProfitBrl !== undefined) {
      const clampedProfit = Math.min(1000000, Math.max(-100000, Math.round(input.estimatedProfitBrl)));
      payload.estimatedProfitBrl = clampedProfit;
    }

    try {
      await setDoc(newQuoteRef, payload);
      return quoteId;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `quotes/${quoteId}`);
    }
  };

  const updateQuoteStatus = async (quoteId: string, status: QuoteStatus) => {
    const path = `quotes/${quoteId}`;
    try {
      await updateDoc(doc(db, 'quotes', quoteId), {
        status,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  };

  const deleteQuote = async (quoteId: string) => {
    const path = `quotes/${quoteId}`;
    try {
      await deleteDoc(doc(db, 'quotes', quoteId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  return (
    <FirebaseContext.Provider
      value={{
        user,
        authReady,
        isAdmin,
        quotes,
        loadingQuotes,
        drawerOpen,
        setDrawerOpen,
        siteMedia,
        signInWithGoogle,
        signOutUser,
        saveQuote,
        updateQuoteStatus,
        deleteQuote,
      }}
    >
      {children}
    </FirebaseContext.Provider>
  );
};

export function useFirebase(): FirebaseContextValue {
  const ctx = useContext(FirebaseContext);
  if (!ctx) {
    throw new Error('useFirebase deve ser usado dentro de FirebaseProvider.');
  }
  return ctx;
}
