export default function Todo({ todo }) {
  if (!todo || todo.length === 0) {
    return <div style={{ padding: '20px', color: '#666' }}>No todos to show</div>
  }

  return (
    <div style={{ padding: '20px' }}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '20px',
          alignItems: 'flex-start',
        }}
      >
        {todo.map((item) => (
          <div
            key={item.id}
            style={{
              width: 280,
              minHeight: 100,
              borderRadius: 8,
              boxShadow: '0 4px 10px rgba(0,0,0,0.06)',
              padding: 16,
              background: '#fff',
              border: '1px solid #efefef',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontSize: 13, color: '#555' }}>#{item.id}</div>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  padding: '4px 8px',
                  borderRadius: 999,
                  background: item.completed ? '#e6ffed' : '#fff3f3',
                  color: item.completed ? '#036a2c' : '#a40000',
                }}
              >
                {item.completed ? '✅ Completed' : '❌ Pending'}
              </div>
            </div>

            <div style={{ fontSize: 16, fontWeight: 700, color: '#111', lineHeight: 1.2 }}>{item.title}</div>

            <div style={{ fontSize: 13, color: '#666' }}>User: {item.userId}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
