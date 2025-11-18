// src/Profile.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Profile() {
  const [user, setUser] = useState(null);
  const [artworks, setArtworks] = useState([]);
  const [newArt, setNewArt] = useState({ title: "",price:"" ,image: "" });
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      setUser(storedUser);
      loadArtworks(storedUser.id);
    }
  }, []);

  //  Load all artworks of this user
  const loadArtworks = async (userId) => {
    const res = await fetch(`http://localhost:5000/artworks?userId=${userId}`);
    const data = await res.json();
    setArtworks(data);
  };

  //  Add or Update artwork
  const handleAddOrUpdateArt = async (e) => {
    e.preventDefault();
    if (!newArt.title || !newArt.image) {
      alert("Please enter both title and image URL!");
      return;
    }

    if (editingId) {
      // UPDATE existing artwork
      const res = await fetch(`http://localhost:5000/artworks/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...newArt, userId: user.id }),
      });

      const updated = await res.json();
      setArtworks(
        artworks.map((art) => (art.id === editingId ? updated : art))
      );

      alert("Artwork updated successfully!");
      setEditingId(null);
    } else {
      //  ADD new artwork
      const res = await fetch("http://localhost:5000/artworks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...newArt, userId: user.id }),
      });

      const added = await res.json();
      setArtworks([...artworks, added]);
      alert("Artwork added successfully!");
    }

    // Reset form
    setNewArt({ title: "", image: "" });
    setShowForm(false);
  };

  //  Handle delete
  const handleDelete = async (id) => {
    await fetch(`http://localhost:5000/artworks/${id}`, { method: "DELETE" });
    setArtworks(artworks.filter((a) => a.id !== id));
  };

  // Handle edit
  const handleEdit = (art) => {
    setNewArt({ title: art.title, price: art.price, image: art.image });
    setEditingId(art.id);
    setShowForm(true);
  };

  //  Handle logout
  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (!user) {
    navigate("/login");
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-100 to-gray-200 flex flex-col items-center justify-start py-10">
      <div className="container max-w-6xl mx-auto px-4">
        {/* Profile section */}
        <div className="bg-white p-6 rounded-lg shadow mb-6 text-center relative">
          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="absolute top-4 right-4 bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition flex items-center space-x-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            <span>Logout</span>
          </button>

          <img
            src={user.avatar}
            alt="avatar"
            className="w-24 h-24 rounded-full mx-auto"
          />
          <h2 className="text-xl font-bold mt-2">{user.name}</h2>
          <p className="text-gray-600">{user.bio}</p>
          <p className="text-gray-500 text-sm mt-1">{user.email}</p>
        </div>

        {/* Artwork section */}
        <div className="bg-white p-6 rounded-lg shadow mb-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">My Artworks</h3>
            <button
              onClick={() => {
                setShowForm(!showForm);
                if (!showForm) {
                  setEditingId(null);
                  setNewArt({ title: "", image: "" });
                }
              }}
              className="bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700 transition flex items-center space-x-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span>{showForm ? "Close Form" : "Add Artwork"}</span>
            </button>
          </div>

          {/* Form */}
          {showForm && (
            <form
              onSubmit={handleAddOrUpdateArt}
              className="space-y-3 mb-6 border-t pt-4"
            >
              <input
                type="text"
                placeholder="Artwork Title"
                value={newArt.title}
                onChange={(e) =>
                  setNewArt({ ...newArt, title: e.target.value })
                }
                className="w-full border border-gray-300 rounded-md p-2"
              />
              <input
                type="number"
                placeholder="Artwork Price"
                value={newArt.price}
                onChange={(e) =>
                  setNewArt({ ...newArt, price: e.target.value })
                }
                className="w-full border border-gray-300 rounded-md p-2"
              />
              <input
                type="text"
                placeholder="Image URL"
                value={newArt.image}
                onChange={(e) =>
                  setNewArt({ ...newArt, image: e.target.value })
                }
                className="w-full border border-gray-300 rounded-md p-2"
              />
              <button
                type="submit"
                className="bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700 transition flex items-center space-x-2"
              >
                
                <span>{editingId ? "Update Artwork" : "Upload Artwork"}</span>
              </button>
            </form>
          )}

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-300">
              <thead className="bg-gray-100">
                <tr>
                  <th className="border px-4 py-2 text-left">#</th>
                  <th className="border px-4 py-2 text-left">Title</th>
                  <th className="border px-4 py-2 text-left">Image</th>
                  <th className="border px-4 py-2 text-left">Price</th>
                  <th className="border px-4 py-2 text-left">Action</th>
                </tr>
              </thead>
              <tbody>
                {artworks.length > 0 ? (
                  artworks.map((art, index) => (
                    <tr key={art.id} className="hover:bg-gray-50">
                      <td className="border px-4 py-2">{index + 1}</td>
                      <td className="border px-4 py-2 font-medium">
                        {art.title}
                      </td>
                      <td className="border px-4 py-2">
                        <img
                          src={art.image}
                          alt={art.title}
                          className="w-20 h-20 object-cover rounded-md"
                        />
                      </td>
                      <td className="border px-4 py-2">
                          {art.price}
                      </td>
                      <td className="border px-4 py-2 space-x-2 flex">
                        <button
                          onClick={() => handleEdit(art)}
                          className="bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700 transition flex items-center space-x-1"
                        >
                         
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(art.id)}
                          className="bg-red-600 text-white px-3 py-1 rounded-md hover:bg-red-700 transition flex items-center space-x-1"
                        >
                          
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="4"
                      className="text-center text-gray-500 py-4"
                    >
                      No artworks found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;