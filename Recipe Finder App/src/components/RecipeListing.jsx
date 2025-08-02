// RecipeListing.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function RecipeListing() {
  const [recipes, setRecipes] = useState(null);
  const [error, setError] = useState('');
  const [randomMode, setRandomMode] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get('https://dummyjson.com/recipes')
      .then((res) => {
        const list = res.data.recipes || [];
        setRecipes(Array.isArray(list) ? list : []);
      })
      .catch(() => setError('Failed to load recipes'));
  }, []);

  const pickRandom = () => {
    if (!recipes || recipes.length === 0) return;
    const rand = recipes[Math.floor(Math.random() * recipes.length)];
    navigate(`/recipe/${rand.id}`);
  };

  if (error) return <div style={{ padding: 20, color: 'red' }}>{error}</div>;
  if (!recipes) return <div style={{ padding: 20 }}>Loading...</div>;
  if (recipes.length === 0) return <div style={{ padding: 20 }}>No recipes found.</div>;

  return (
    <div style={{ padding: 20, fontFamily: 'system-ui, sans-serif', maxWidth: 1000, margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Recipes</h1>
        <div>
          <label style={{ marginRight: 8 }}>
            <input
              type="checkbox"
              checked={randomMode}
              onChange={() => setRandomMode((r) => !r)}
            />{' '}
            Random recipe mode
          </label>
          {randomMode && (
            <button onClick={pickRandom} style={{ padding: '6px 12px', cursor: 'pointer' }}>
              Go to Random Recipe
            </button>
          )}
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gap: 16,
          gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))',
          marginTop: 12,
        }}
      >
        {recipes.map((r) => (
          <div
            key={r.id}
            onClick={() => navigate(`/recipe/${r.id}`)}
            style={{
              border: '1px solid #ddd',
              borderRadius: 8,
              overflow: 'hidden',
              padding: 8,
              background: '#fff',
              cursor: 'pointer',
            }}
          >
            <div style={{ marginBottom: 8 }}>
              <img
                src={r.image}
                alt={r.name}
                style={{ width: '100%', height: 120, objectFit: 'cover', borderRadius: 4 }}
                onError={(e) => {
                  e.currentTarget.src = 'https://via.placeholder.com/300x120?text=No+Image';
                }}
              />
            </div>
            <h3 style={{ margin: '4px 0' }}>{r.name}</h3>
            <p style={{ margin: 0, fontSize: 12, color: '#555' }}>
              Cuisine: {r.cuisine || 'Unknown'}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}















//
//
//
// // RecipeListing.jsx
// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
//
// export default function RecipeListing() {
//   const [recipes, setRecipes] = useState(null);
//   const [error, setError] = useState('');
//
//   useEffect(() => {
//     axios
//       .get('https://dummyjson.com/recipes')
//       .then((res) => {
//         // API returns { recipes: [...] }
//         const list = res.data.recipes || [];
//         setRecipes(list);
//       })
//       .catch(() => setError('Failed to load recipes'));
//   }, []);
//
//   if (error) return <div style={{ padding: 20, color: 'red' }}>{error}</div>;
//   if (!recipes) return <div style={{ padding: 20 }}>Loading...</div>;
//   if (recipes.length === 0) return <div style={{ padding: 20 }}>No recipes found.</div>;
//
//   return (
//     <div style={{ padding: 20, fontFamily: 'system-ui, sans-serif' }}>
//       <h1>Recipes</h1>
//       <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))' }}>
//         {recipes.map((r) => (
//           <div
//             key={r.id}
//             style={{
//               border: '1px solid #ddd',
//               borderRadius: 8,
//               overflow: 'hidden',
//               padding: 8,
//               background: '#fff',
//             }}
//           >
//             <div style={{ marginBottom: 8 }}>
//               <img
//                 src={r.image}
//                 alt={r.name}
//                 style={{ width: '100%', height: 120, objectFit: 'cover', borderRadius: 4 }}
//                 onError={(e) => {
//                   e.currentTarget.src = 'https://via.placeholder.com/300x120?text=No+Image';
//                 }}
//               />
//             </div>
//             <h3 style={{ margin: '4px 0' }}>{r.name}</h3>
//             <p style={{ margin: 0, fontSize: 12, color: '#555' }}>
//               Cuisine: {r.cuisine || 'Unknown'}
//             </p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
// // import React from 'react';
// // import axios from 'axios';
// // import { useState } from 'react'
// //
// // function RecipeListing()
// // {
// //
// //     const [data , setData] = useState(null);
// //
// //     let recipe = axios.get("https://dummyjson.com/recipes");
// //     console.log("hello")
// //     setData(recipe.data);
// //
// //     if(!data)
// //      {
// //         return <div>Loading</div>
// //      }
// //      else {
// //      return (
// //         <>
// //          <h1>{recipe.name}</h1>
// //          <h2>{recipe.cuisine}</h2>
// //          <h1>{recipes.image}</h1>
// //         </>
// //
// //         );
// //     }
// //
// }
//
// export default RecipeListing;