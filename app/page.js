'use client';

import { useState } from 'react';
import Card from './card';
import Contador from './contador';
import Pokemones from './pokemones';
import StarWars from './starwars';
import styles from './page.module.css';

// datos iniciales (tus compañeros)
const iniciales = [
  { id: 1, nombre: 'Diego Rivas', edad: 20, profesion: 'Scrum Master' },
  { id: 2, nombre: 'Ángel Chura', edad: 21, profesion: 'Técnico en Redes' },
  { id: 3, nombre: 'Daynor Mamani', edad: 20, profesion: 'Desarrollador Junior' },
  { id: 4, nombre: 'Luis Lazo', edad: 21, profesion: 'Analista de Datos' },
  { id: 5, nombre: 'Eva Chino', edad: 20, profesion: 'Diseñadora Gráfica' },
  { id: 6, nombre: 'José Alcozer', edad: 21, profesion: 'Soporte TI' }
];

const profesiones = ['Desarrollador', 'Diseñador', 'Analista', 'Tester', 'DevOps', 'Soporte'];
const nombres = ['Lucía', 'Carlos', 'María', 'Javier', 'Valeria', 'Fernando'];

function randomItem(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

export default function Home() {
  const [personas, setPersonas] = useState(iniciales);
  const [nextId, setNextId] = useState(7);

  const agregarCard = () => {
    const nueva = {
      id: nextId,
      nombre: `${randomItem(nombres)} ${randomItem(['Rojas', 'Pérez', 'Gómez', 'Luna'])}`,
      edad: Math.random() < 0.5 ? 20 : 21,
      profesion: randomItem(profesiones)
    };
    setPersonas([...personas, nueva]);
    setNextId(nextId + 1);
  };

  const removerUltimo = () => {
    if (personas.length > 0) setPersonas(personas.slice(0, -1));
  };

  return (
    <main className={styles.main}>
      <h1>Hola UAB</h1>

      <Contador />

      <div style={{ margin: '2rem 0' }}>
        <button onClick={agregarCard} style={{ marginRight: '.5rem' }}>
          Agregar Card
        </button>
        <button onClick={removerUltimo}>
          Remover último
        </button>
      </div>

      <div className={styles.grid}>
        {personas.map(p => (
          <Card key={p.id} nombre={p.nombre} edad={p.edad} profesion={p.profesion} />
        ))}
      </div>

      <Pokemones />
      <StarWars />
    </main>
  );
}