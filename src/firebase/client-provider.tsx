'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { initializeFirebase } from './init';
import { FirebaseProvider } from './provider';
import type { FirebaseApp } from 'firebase/app';
import type { Auth } from 'firebase/auth';
import type { Firestore } from 'firebase/firestore';

interface FirebaseInstances {
  app: FirebaseApp;
  auth: Auth;
  firestore: Firestore;
}

interface FirebaseClientProviderProps {
  children: React.ReactNode;
}

export function FirebaseClientProvider({ children }: FirebaseClientProviderProps) {
  const [instances, setInstances] = useState<FirebaseInstances | null>(null);

  useEffect(() => {
    const { firebaseApp, auth, firestore } = initializeFirebase();
    setInstances({ app: firebaseApp, auth, firestore });
  }, []);

  const memoizedProvider = useMemo(() => {
    if (!instances) return null;
    return (
      <FirebaseProvider app={instances.app} auth={instances.auth} firestore={instances.firestore}>
        {children}
      </FirebaseProvider>
    );
  }, [instances, children]);

  if (!instances) {
    return null; // Or a loading spinner
  }

  return memoizedProvider;
}
