import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const MainPage = () => {
  const [files, setFiles] = useState([]);
  const [file, setFile] = useState(null);
  const navigate = useNavigate();

  const fetchFiles = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/excels/", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      setFiles(res.data);
    } catch (err) {
      if (err.response && err.response.status === 401) {
        navigate("/login");
      } else {
        console.error(err);
      }
    }
  };

  useEffect(() => {
    fetchFiles();
  }, []);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      await axios.post("http://127.0.0.1:8000/api/excels/", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      setFile(null);
      fetchFiles();
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert("Upload failed");
    }
  };

  return (
    <div className="w-full max-w-2xl p-8 bg-white rounded shadow-md">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-[#8b4513]">Your Excel Files</h2>
      </div>

      <form className="flex mb-4" onSubmit={handleUpload}>
        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          className="flex-1 border border-[#8b4513] rounded p-2 mr-2"
          required
        />
        <button
          type="submit"
          className="bg-[#8b4513] text-white py-2 px-4 rounded hover:opacity-90 transition"
        >
          Upload
        </button>
      </form>

      {files.map((f) => (
        <div key={f.id} className="mb-6">
          <h3 className="text-lg font-semibold mb-2 text-[#8b4513]">{f.file}</h3>
          {f.data && f.data.length > 0 ? (
            <table className="table-auto border-collapse border border-[#8b4513] w-full">
              <thead>
                <tr>
                  {Object.keys(f.data[0]).map((header) => (
                    <th
                      key={header}
                      className="border border-[#8b4513] px-4 py-2 bg-[#f5f5dc] text-[#8b4513]"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {f.data.map((row, index) => (
                  <tr key={index}>
                    {Object.values(row).map((value, i) => (
                      <td
                        key={i}
                        className="border border-[#8b4513] px-4 py-2 text-[#8b4513]"
                      >
                        {value}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="text-[#8b4513]">No data available</p>
          )}
        </div>
      ))}
    </div>
  );
};

export default MainPage;
