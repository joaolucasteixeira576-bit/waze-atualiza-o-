import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@praiassocial:user';
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (raw) setUser(JSON.parse(raw));
      })
      .finally(() => setCarregando(false));
  }, []);

  async function salvar(perfil) {
    setUser(perfil);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(perfil));
  }

  // PROTÓTIPO: sem backend real — qualquer e-mail/senha entra no login,
  // criando um perfil básico. O cadastro completo (fotos, bio, interesses)
  // acontece na tela de Cadastro.
  async function entrar(email, _senha) {
    const nomeBase = email.split('@')[0] || 'Usuário';
    await salvar({
      id: `user-${Date.now()}`,
      nome: nomeBase.charAt(0).toUpperCase() + nomeBase.slice(1),
      email,
      idade: null,
      cidade: '',
      bio: '',
      fotos: [],
      interesses: [],
      criadoEm: Date.now(),
    });
  }

  async function cadastrar(dadosPerfil) {
    await salvar({
      id: `user-${Date.now()}`,
      criadoEm: Date.now(),
      ...dadosPerfil,
    });
  }

  async function atualizarPerfil(dados) {
    await salvar({ ...user, ...dados });
  }

  async function sair() {
    setUser(null);
    await AsyncStorage.removeItem(STORAGE_KEY);
  }

  return (
    <AuthContext.Provider value={{ user, carregando, entrar, cadastrar, atualizarPerfil, sair }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
