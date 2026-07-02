import React, { useEffect, useRef, useState } from "react";
import customFetch from "../utilits/customFetch";
import Select from "react-select";
const NoteIssue = () => {
  const [notes, setNotes] = useState([]);
  const [selectedNote, setSelectedNote] = useState(null);
  const [details, setDetails] = useState({ price: "0" });
  useEffect(() => {
    if (selectedNote) {
      searchItem(selectedNote.value);
    }
  }, [selectedNote]);
  const searchItem = async (noteType) => {
    try {
      const response = await customFetch.get(`/admin/item/${noteType}`);
      setDetails(response?.data);
    } catch (error) {
      console.error(error);
    }
  };

  const notelist = async () => {
    try {
      const response = await customFetch.get("/admin/notes");
      setNotes(response?.data?.notes);
    } catch (error) {
      console.error();
    }
  };
  useEffect(() => {
    notelist();
  }, []);
  const noteOptions = notes.map((note) => ({
    value: note.noteType,
    label: note.noteType,
  }));
  return (
    <>
      <div className="space-y-4">
        <div className="relative">
          <label className="block text-sm font-medium text-gray-700">
            Note Type
          </label>
          <Select
            className="mt-2"
            options={noteOptions}
            placeholder="Search for a note..."
            isSearchable
            value={selectedNote}
            onChange={setSelectedNote}
            name="noteType"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Price
          </label>
          <input
            type="text"
            name="price"
            className="mt-1 p-2 cursor-not-allowed block w-full text-gray-950 rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            value={details && details.price !== undefined ? details.price : "0"}
            readOnly
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Quantity
          </label>
          <input
            type="number"
            name="quantity"
            className="mt-1 p-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Issue Date
          </label>
          <input
            type="date"
            name="issueDate"
            className="mt-1 p-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
          />
        </div>
      </div>
    </>
  );
};

export default NoteIssue;
