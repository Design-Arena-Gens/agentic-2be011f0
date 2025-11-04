'use client';

import { useEffect, useState } from 'react';

interface Player {
  name: string;
  team: string;
  tournaments: string[];
}

export default function Home() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchPlayers();
  }, []);

  const fetchPlayers = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/players');
      if (!response.ok) {
        throw new Error('Failed to fetch players');
      }
      const data = await response.json();
      setPlayers(data.players || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '2rem'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        background: 'white',
        borderRadius: '12px',
        padding: '2rem',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
      }}>
        <h1 style={{
          fontSize: '2.5rem',
          marginBottom: '0.5rem',
          color: '#1a202c',
          textAlign: 'center'
        }}>
          🇨🇳 Chinese Dota 2 Players
        </h1>
        <p style={{
          textAlign: 'center',
          color: '#718096',
          fontSize: '1.1rem',
          marginBottom: '2rem'
        }}>
          Competing in Liquipedia Tier 1 Tournaments - 2025
        </p>

        {loading && (
          <div style={{
            textAlign: 'center',
            padding: '3rem',
            fontSize: '1.2rem',
            color: '#4a5568'
          }}>
            <div style={{
              border: '4px solid #f3f4f6',
              borderTop: '4px solid #667eea',
              borderRadius: '50%',
              width: '50px',
              height: '50px',
              animation: 'spin 1s linear infinite',
              margin: '0 auto 1rem'
            }} />
            Loading players...
            <style>{`
              @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
              }
            `}</style>
          </div>
        )}

        {error && (
          <div style={{
            background: '#fed7d7',
            color: '#c53030',
            padding: '1rem',
            borderRadius: '8px',
            marginBottom: '1rem',
            textAlign: 'center'
          }}>
            Error: {error}
          </div>
        )}

        {!loading && !error && players.length === 0 && (
          <div style={{
            textAlign: 'center',
            padding: '3rem',
            color: '#718096',
            fontSize: '1.1rem'
          }}>
            No players found for 2025 Tier 1 tournaments.
          </div>
        )}

        {!loading && !error && players.length > 0 && (
          <>
            <div style={{
              background: '#edf2f7',
              padding: '1rem',
              borderRadius: '8px',
              marginBottom: '2rem',
              textAlign: 'center'
            }}>
              <strong style={{ fontSize: '1.5rem', color: '#2d3748' }}>
                {players.length}
              </strong>
              <span style={{ color: '#4a5568', marginLeft: '0.5rem' }}>
                players found
              </span>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: '1.5rem'
            }}>
              {players.map((player, index) => (
                <div
                  key={index}
                  style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    borderRadius: '10px',
                    padding: '1.5rem',
                    color: 'white',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                    transition: 'transform 0.2s',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-5px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <h3 style={{
                    fontSize: '1.5rem',
                    marginBottom: '0.5rem',
                    fontWeight: 'bold'
                  }}>
                    {player.name}
                  </h3>
                  <p style={{
                    fontSize: '1rem',
                    marginBottom: '1rem',
                    opacity: 0.9
                  }}>
                    <strong>Team:</strong> {player.team}
                  </p>
                  <div>
                    <p style={{
                      fontSize: '0.9rem',
                      marginBottom: '0.5rem',
                      fontWeight: 'bold'
                    }}>
                      Tournaments ({player.tournaments.length}):
                    </p>
                    <ul style={{
                      listStyle: 'none',
                      padding: 0,
                      margin: 0,
                      fontSize: '0.85rem',
                      opacity: 0.9
                    }}>
                      {player.tournaments.map((tournament, idx) => (
                        <li key={idx} style={{ marginBottom: '0.25rem' }}>
                          • {tournament}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
