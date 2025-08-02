// RecipeDetail.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

export default function RecipeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`https://dummyjson.com/recipes/${id}`)
      .then((res) => setRecipe(res.data))
      .catch(() => setError('Could not load recipe'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div style={{ padding: 20 }}>Loading recipe...</div>;
  if (error) return <div style={{ padding: 20, color: 'red' }}>{error}</div>;
  if (!recipe) return <div style={{ padding: 20 }}>Recipe not found.</div>;

  return (
    <div style={{ padding: 20, fontFamily: 'system-ui, sans-serif', maxWidth: 800, margin: '0 auto' }}>
      <div style={{ marginBottom: 10, cursor: 'pointer', color: '#007bff' }} onClick={() => navigate(-1)}>
        ← Back
      </div>
      <h1>{recipe.name}</h1>
      <div style={{ fontSize: 14, color: '#555' }}>{recipe.cuisine || 'Unknown Cuisine'}</div>
      <div style={{ marginTop: 12 }}>
        <img
          src={recipe.image}
          alt={recipe.name}
          style={{ width: '100%', maxHeight: 300, objectFit: 'cover', borderRadius: 6 }}
          onError={(e) => {
            e.currentTarget.src = 'https://via.placeholder.com/600x300?text=No+Image';
          }}
        />
      </div>
      <div style={{ marginTop: 16 }}>
        <strong>Description:</strong>
        <p>{recipe.description || 'No description.'}</p>
      </div>
      {recipe.ingredients && (
        <div style={{ marginTop: 12 }}>
          <strong>Ingredients:</strong>
          <ul>
            {recipe.ingredients.map((ing, i) => (
              <li key={i}>{ing}</li>
            ))}
          </ul>
        </div>
      )}
      {recipe.instructions && (
        <div style={{ marginTop: 12 }}>
          <strong>Instructions:</strong>
          <p>{recipe.instructions}</p>
        </div>
      )}
    </div>
  );
}
