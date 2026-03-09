import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect } from 'react'

export const Route = createFileRoute('/notes')({
  component: HalamanCatatanSimpel,
})

type NoteItem = {
  id: string
  judul: string
  isi: string
  tgl: string
}

function HalamanCatatanSimpel() {
  const [list, setList] = useState<NoteItem[]>([])
  const [j, setJ] = useState('')
  const [i, setI] = useState('')
  const [load, setLoad] = useState(true)

  const ambil = async () => {
    try {
      const res = await fetch('http://localhost:8000/notes')
      const data = await res.json()
      setList(data.map((n: any) => ({
        id: n.id,
        judul: n.title,
        isi: n.content,
        tgl: n.createdAt
      })))
    } catch (e) {
      console.error('error woe!:', e)
    } finally {
      setLoad(false)
    }
  }

  useEffect(() => {
    ambil()
  }, [])

  const tambah = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!j || !i) return
    try {
      await fetch('http://localhost:8000/notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: j, content: i }),
      })
      setJ('')
      setI('')
      ambil()
    } catch (e) {
      alert('gagal simpen!')
    }
  }

  const hapus = async (id: string) => {
    if (!confirm('Hapus nih?')) return
    await fetch(`http://localhost:8000/notes/${id}`, { method: 'DELETE' })
    ambil()
  }

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: 'auto' }}>
      <h1 style={{ borderBottom: '2px solid black', paddingBottom: '10px' }}>Catatan Gw</h1>

      <form onSubmit={tambah} style={{ border: '1px solid gray', padding: '15px', marginBottom: '30px' }}>
        <div style={{ marginBottom: '10px' }}>
          <div>Judul:</div>
          <input
            value={j}
            onChange={e => setJ(e.target.value)}
            style={{ width: '100%', border: '1px solid #ccc' }}
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <div>Isi:</div>
          <textarea
            value={i}
            onChange={e => setI(e.target.value)}
            style={{ width: '100%', height: '80px', border: '1px solid #ccc' }}
          />
        </div>
        <button type="submit">Simpen aja lah</button>
      </form>

      {load ? (
        <p>Bentar...</p>
      ) : (
        <div>
          {list.map(n => (
            <div key={n.id} style={{ border: '1px solid black', padding: '10px', marginBottom: '10px' }}>
              <h3 style={{ margin: '0 0 5px 0' }}>{n.judul}</h3>
              <p style={{ margin: '0 0 10px 0' }}>{n.isi}</p>
              <div style={{ fontSize: '11px', color: 'gray' }}>
                Dibuat pas: {new Date(n.tgl).toLocaleString()} |
                <button onClick={() => hapus(n.id)} style={{ marginLeft: '10px', color: 'red', border: 'none', background: 'none', cursor: 'pointer' }}>
                  Hapus
                </button>
              </div>
            </div>
          ))}
          {list.length === 0 && <p>Kosong kyk dompet...</p>}
        </div>
      )}
    </div>
  )
}
