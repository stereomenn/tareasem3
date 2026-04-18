import React from 'react';
import { StatusBar } from 'expo-status-bar';
import UserProfileCard from './components/UserProfileCard';

export default function App() {
  return (
    <>
      <UserProfileCard />
      <StatusBar style="auto" />
    </>
  );
}
