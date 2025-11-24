import React, { useState } from "react";
import { ArrowLeft } from "lucide-react";

const StoryModal = ({ setShowModal, fetchStories }) => {
  const bgColors = ["#CE93D8", "#29B6F6", "#FF8A65", "#4DB6AC", "#BA68C8"];

  const [mode, setMode] = useState("");
  const [background, setBackground] = useState(bgColors[0]);
  const [text, setText] = useState("");
  const [media, setMedia] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  const handleMediaUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setMedia(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleCreateStory = async () => {};

  return (
    <div className=" fixed inset-0 z-110 min-h-screen bg-black/80 backdrop-blur text-white flex items-center  justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-4 flex items-center justify-between">
          <button
            onClick={() => setShowModal(false)}
            className="text-white p-2 cursor-pointer"
          >
            <ArrowLeft />
          </button>
          <h2 className="text-lg font-semibold">Create Story</h2>
          <span className="w-10"></span>
        </div>
      </div>
    </div>
  );
};

export default StoryModal;
