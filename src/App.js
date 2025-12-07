import logo from "./logo.svg";
import "./App.css";
import { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState({
    name: "",
    address: "",
    email: "",
    phonenumber: "",
    gender: "",
    hobbies: [],
  });
  const [formData, setFormData] = useState([]);
  const [id, setId] = useState(null);

  const { name, address, email, phonenumber, gender, hobbies } = data;

  const fetchApi = async () => {
    const res = await fetch("http://localhost:8000/getuser");
    const result = await res.json();
    setFormData(result);
  };
  
  useEffect(() => {
    fetchApi();
  }, []);
  console.log(formData);

  const handleChange = (e) => {
    const { name, value, checked } = e.target;

    if (name === "phonenumber") {
      if (/[^0-9]/.test(value)) {
        alert("Only numbers are allowed in the phone number.");
        return;
      }
      setData({
        ...data,
        [name]: value,
      });
    } else if (name === "hobbies") {
      if (checked) {
        setData({ ...data, hobbies: [...hobbies, value] });
      } else {
        const selected = hobbies.filter((item) => item !== value);

        setData({ ...data, hobbies: selected });
      }
    } else {
      setData({
        ...data,
        [name]: value,
      });
    }
  };

  const handleSubmit = () => {
    if (
      !data.name ||
      !data.email ||
      !data.address ||
      !data.phonenumber ||
      !data.gender ||
      data.hobbies.length == 0
    ) {
      alert("Please fill out all fields.");
      return;
    }
    if (data.phonenumber.length < 10) {
      alert("please enter 10 digits in phonenumber");
      return;
    }

    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    const raw = JSON.stringify({
      name: name,
      address: address,
      email: email,
      phoneNumber: phonenumber,
      gender: gender,
      hobby: hobbies,
    });

    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "follow",
    };

    fetch("http://localhost:8000/adduser", requestOptions)
      .then((response) => response.text())
      .then((result) => {
        console.log(result);
        fetchApi();

        setData({
          name: "",
          address: "",
          email: "",
          phonenumber: "",
          gender: "",
          hobbies: [],
        });
      })
      .catch((error) => console.error(error));

    console.log(data);
  };

  const handleEdit = (item) => {
    setData({
      name: item.name,
      address: item.address,
      email: item.email,
      phonenumber: item.phoneNumber,
      gender: item.gender,
      hobbies: item.hobby,
    });
    setId(item._id);
  };

  const handleUpdate = () => {
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    const raw = JSON.stringify({
      name: name,
      address: address,
      email: email,
      phoneNumber: phonenumber,
      gender: gender,
      hobby: hobbies,
    });

    const requestOptions = {
      method: "PUT",
      headers: myHeaders,
      body: raw,
      redirect: "follow",
    };

    fetch(`http://localhost:8000/update/${id}`, requestOptions)
      .then((response) => response.text())
      .then((result) => {
        console.log(result);
        fetchApi();
        setId(null);
        setData({
          name: "",
          address: "",
          email: "",
          phonenumber: "",
          gender: "",
          hobbies: [],
        });
      })
      .catch((error) => console.error(error));
  };
  const handleDelete = (item) => {
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    // const raw = JSON.stringify({
    //   "name": "riya"
    // });

    const requestOptions = {
      method: "DELETE",
      headers: myHeaders,
      // body: raw,
      redirect: "follow",
    };

    fetch(`http://localhost:8000/delete/${item._id}`, requestOptions)
      .then((response) => response.text())
      .then((result) => {
        console.log(result);
        fetchApi();
      })
      .catch((error) => console.error(error));
  };
  console.log(data.hobbies, "i am hobbies");

  console.log(data, "i am data");

  return (
    <>
      <div className="w-25 border m-auto p-5 mt-5">
        <div className="mb-3">
          <label for="exampleFormControlInput1" className="form-label">
            Name
          </label>
          <input
            type="text"
            className="form-control"
            id="exampleFormControlInput1"
            placeholder="enter your name"
            name="name"
            onChange={handleChange}
            value={name}
          />
        </div>
        <div className="mb-3">
          <label for="exampleFormControlInput1" className="form-label">
            Address
          </label>
          <input
            type="text"
            className="form-control"
            id="exampleFormControlInput1"
            placeholder="name@example.com"
            name="address"
            onChange={handleChange}
            value={address}
          />
        </div>
        <div className="mb-3">
          <label for="exampleFormControlInput1" className="form-label">
            Email
          </label>
          <input
            type="email"
            className="form-control"
            id="exampleFormControlInput1"
            placeholder="name@example.com"
            name="email"
            onChange={handleChange}
            value={email}
          />
        </div>
        <div className="mb-3">
          <label for="exampleFormControlInput1" className="form-label">
            Phone Number
          </label>
          <input
            type="text"
            className="form-control"
            id="exampleFormControlInput1"
            placeholder="enter your name"
            name="phonenumber"
            value={phonenumber}
            onChange={handleChange}
            maxLength={10}
            minLength={10}
          />
        </div>
        <div className="form-check">
          <input
            type="radio"
            name="gender"
            id="flexRadioDefault1"
            value="female"
            checked={gender === "female"}
            onChange={handleChange}
          />
          <label className="form-check-label" htmlFor="flexRadioDefault1">
            Female
          </label>
        </div>
        <div className="form-check">
          <input
            type="radio"
            name="gender"
            id="flexRadioDefault2"
            value="male"
            checked={gender === "male"}
            onChange={handleChange}
          />
          <label className="form-check-label" htmlFor="flexRadioDefault2">
            Male
          </label>
        </div>
        <div className="form-check form-check-inline">
          <h6 className="my-2">Hobbies:</h6>
          <input
            className="form-check-input"
            type="checkbox"
            onChange={handleChange}
            name="hobbies"
            value="Reading"
            checked={hobbies.includes("Reading")}
          />
          <label className="form-check-label" htmlFor="inlineCheckbox1">
            Reading
          </label>
        </div>
        <br></br>
        <div className="form-check form-check-inline">
          <input
            className="form-check-input"
            type="checkbox"
            onChange={handleChange}
            name="hobbies"
            value="ListeningSong"
            checked={hobbies.includes("ListeningSong")}
          />
          <label className="form-check-label" htmlFor="inlineCheckbox2">
            Listening Song
          </label>
        </div>
        <br></br>
        <div className="form-check form-check-inline">
          <input
            className="form-check-input"
            type="checkbox"
            onChange={handleChange}
            name="hobbies"
            value="Travelling"
            checked={hobbies.includes("Travelling")}
          />
          <label className="form-check-label" htmlFor="inlineCheckbox3">
            Travelling
          </label>
        </div>
        <br></br>
        <div className="form-check form-check-inline">
          <input
            className="form-check-input"
            type="checkbox"
            onChange={handleChange}
            name="hobbies"
            value="ExploreNewThings"
            checked={hobbies.includes("ExploreNewThings")}
          />
          <label className="form-check-label" htmlFor="inlineCheckbox3">
            Explore New Things
          </label>
        </div>
        <br></br>
        <div className="form-check form-check-inline">
          <input
            className="form-check-input"
            type="checkbox"
            name="hobbies"
            onChange={handleChange}
            value="Drawing"
            checked={hobbies.includes("Drawing")}
          />
          <label className="form-check-label" htmlFor="inlineCheckbox3">
            Drawing
          </label>
        </div>
        <br></br>
        <button
          type="button"
          class="btn btn-primary mt-3"
          onClick={id ? handleUpdate : handleSubmit}
        >
          {id ? "Update" : "Submit"}
        </button>
      </div>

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
  );
}

export default App;
