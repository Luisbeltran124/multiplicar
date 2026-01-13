import { useState } from 'react'

function App() {
  const [base, setBase] = useState(5);
  const [limite, setLimite] = useState(10);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Tarea: Tabla de Multiplicar</h1>
      <div style={{ marginBottom: '20px' }}>
        <label>Número base: </label>
        <input type="number" value={base} onChange={(e) => setBase(parseInt(e.target.value) || 0)} />
        <br /><br />
        <label>Hasta el número: </label>
        <input type="number" value={limite} onChange={(e) => setLimite(parseInt(e.target.value) || 0)} />
      </div>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Operación</th>
            <th>Resultado</th>
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: limite }, (_, i) => i + 1).map((num) => (
            <tr key={num}>
              <td>{base} x {num}</td>
              <td>{base * num}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default App