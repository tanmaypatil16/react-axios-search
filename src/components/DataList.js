function DataList({ data }) {
  return (
    <div className="card-container">
      {data.length ? (
        data.map((user) => (
          <div className="card" key={user.id}>
            <h3>{user.name}</h3>
            <p>📧 {user.email}</p>
            <p>🏢 {user.company.name}</p>
          </div>
        ))
      ) : (
        <p className="no-result">No users found</p>
      )}
    </div>
  );
}

export default DataList;