import { useState, useEffect } from 'react';
import { Work, Category, User } from '../types';

export function useWorks(category?: string, userId?: string, query?: string) {
  const [works, setWorks] = useState<Work[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWorks = async () => {
      setLoading(true);
      try {
        let url = '/api/works';
        const params = new URLSearchParams();
        if (category) params.append('category', category);
        if (userId) params.append('user_id', userId);
        if (query) params.append('q', query);
        if (params.toString()) url += `?${params.toString()}`;

        const res = await fetch(url);
        const data = await res.json();
        setWorks(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchWorks();
  }, [category, userId, query]);

  return { works, loading };
}

export function useWork(id?: string) {
  const [work, setWork] = useState<Work | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    const fetchWork = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/works/${id}`);
        const data = await res.json();
        setWork(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchWork();
  }, [id]);

  return { work, loading };
}

export function useUser(username?: string) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!username) return;
    const fetchUser = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/users/${username}`);
        const data = await res.json();
        setUser(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [username]);

  return { user, loading };
}

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch('/api/categories');
        const data = await res.json();
        setCategories(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  return { categories, loading };
}
