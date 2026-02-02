
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useDebounce } from '../hooks/useDebounce';

export default function MenuManagement() {
  const [menu, setMenu] = useState([]);
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 300);

  useEffect(() => {
    const fetchMenu = async () => {
      const url = debouncedSearch
        ? `${import.meta.env.VITE_API_URL}/api/menu/search?q=${debouncedSearch}`
        : `${import.meta.env.VITE_API_URL}/api/menu`;
      const res = await axios.get(url);
      setMenu(res.data);
    };
    fetchMenu();
  }, [debouncedSearch]);

  return (
    <div>
      <h2>Menu Management</h2>
      <input
        placeholder="Search menu..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      <ul>
        {menu.map(item => (
          <li key={item._id}>
            {item.name} - ₹{item.price}
          </li>
        ))}
      </ul>
    </div>
  );
}
