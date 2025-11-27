import React, { useState, useEffect } from 'react';

const With = ({ isAdmin = false }) => {
  const [men, setMen] = useState([]);
  const [women, setWomen] = useState([]);
  const [newName, setNewName] = useState('');
  const [newGender, setNewGender] = useState('woman');

  useEffect(() => {
    const menData = JSON.parse(localStorage.getItem('menPerfumes')) || [];
    const womenData = JSON.parse(localStorage.getItem('womenPerfumes')) || [];
    setMen(menData);
    setWomen(womenData);
  }, []);

  useEffect(() => {
    localStorage.setItem('menPerfumes', JSON.stringify(men));
  }, [men]);

  useEffect(() => {
    localStorage.setItem('womenPerfumes', JSON.stringify(women));
  }, [women]);

  const addPerfume = (e) => {
    e.preventDefault();
    if (!isAdmin) return; // İstifadəçi əlavə edə bilməz
    if (!newName.trim()) return;
    if (newGender === 'man') {
      setMen((p) => [...p, { id: Date.now(), name: newName.trim() }]);
    } else {
      setWomen((p) => [...p, { id: Date.now(), name: newName.trim() }]);
    }
    setNewName('');
  };

  const deletePerfume = (gender, id) => {
    if (!isAdmin) return; // İstifadəçi silə bilməz
    if (gender === 'man') {
      setMen(men.filter((p) => p.id !== id));
    } else {
      setWomen(women.filter((p) => p.id !== id));
    }
  };

  const maxRows = Math.max(men.length, women.length);

  return (
    <div className="min-h-screen bg-green-50 p-6">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-green-700">Mənim Ətirlər Səhifəsi</h1>
        <p className="text-green-600 mt-2">Sadə frontend cədvəl — yalnız admin əlavə edə və silə bilər</p>
      </header>

      <main>
        <div className="overflow-x-auto border rounded-lg shadow-sm">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium">Kişi ətirləri</th>
                <th className="px-4 py-3 text-left text-sm font-medium">Qadın ətirləri</th>
              </tr>
            </thead>
            <tbody className="bg-white">
              {Array.from({ length: maxRows }).map((_, idx) => {
                const m = men[idx];
                const w = women[idx];
                return (
                  <tr key={idx} className="odd:bg-white even:bg-gray-50">
                    <td className="px-4 py-3 text-sm">
                      {m ? (
                        <>
                          {m.name}
                          {isAdmin && (
                            <button onClick={() => deletePerfume('man', m.id)} className="ml-2 text-red-500 hover:text-red-700">
                              Sil
                            </button>
                          )}
                        </>
                      ) : ''}
                    </td>
                    <td className="px-4 py-3 text-sm">
                      {w ? (
                        <>
                          {w.name}
                          {isAdmin && (
                            <button onClick={() => deletePerfume('woman', w.id)} className="ml-2 text-red-500 hover:text-red-700">
                              Sil
                            </button>
                          )}
                        </>
                      ) : ''}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {isAdmin && (
          <form onSubmit={addPerfume} className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-3 items-end">
            <div className="md:col-span-2">
              <label className="block text-sm text-gray-700">Ətir adı</label>
              <input
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="mt-1 w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-300"
                placeholder="Məs. My Perfume"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700">Kateqoriya</label>
              <select
                value={newGender}
                onChange={(e) => setNewGender(e.target.value)}
                className="mt-1 w-full px-3 py-2 border rounded-md"
              >
                <option value="woman">Qadın</option>
                <option value="man">Kişi</option>
              </select>
            </div>

            <div className="md:col-span-3 text-right">
              <button
                type="submit"
                className="px-4 py-2 rounded-md shadow-sm bg-green-500 text-white hover:bg-green-600"
              >
                Ətir əlavə et
              </button>
            </div>
          </form>
        )}
      </main>
    </div>
  );
};

export default With;