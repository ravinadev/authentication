import React from 'react'

const Table = () => {
  return (
   <>
     <table className="table table-hover table-bordered mt-5">
        <thead className="table-primary">
          <tr>
            <th>Name</th>
            <th>Address</th>
            <th>Email</th>
            <th>Phone Number</th>
            <th>Gender</th>
            <th>Hobbies</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {formData.map((item, i) => (
            <tr key={i}>
              <td>{item.name}</td>
              <td>{item.address}</td>
              <td>{item.email}</td>
              <td>{item.phoneNumber}</td>
              <td>{item.gender}</td>
              <td>{item.hobby}</td>
              <td>
                <button
                  onClick={() => handleEdit(item)}
                  className="btn btn-primary"
                >
                  Edit
                </button>{" "}
                <button
                  onClick={() => handleDelete(item)}
                  className="btn btn-danger"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
   </>
  )
}

export default Table