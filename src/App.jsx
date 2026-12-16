import React, { useState } from "react";

import WeddingCover from "./components/WeddingCover";
import SaveTheDate from "./components/SaveTheDate";
import CeremonyInfo from "./components/CeremonyInfo";
import FloatingHearts from "./components/FloatingHearts";
import PhotoGallery from "./components/PhotoGallery";
import WeddingMusic from "./components/WeddingMusic";

// Named imports from WeddingDetails.jsx
import {
  ReceptionInfo,
  WeddingSchedule,
  Guestbook
} from "./components/WeddingDetails";
import WeddingLocation from "./components/WeddingLocation";
import RSVP from "./components/RSVP";
import LoveStory from "./components/LoveStory";

function App() {
  const [opened, setOpened] = useState(false);
  const [startMusic, setStartMusic] = useState(false);

  return (
    <main className="wedding-app">
      {!opened ? (
        <WeddingCover
          onStartMusic={() => setStartMusic(true)}
          onOpen={() => setOpened(true)}
        />
      ) : (
        <div className="wedding-pages">
          <FloatingHearts />
          <SaveTheDate />
          <CeremonyInfo />
          <ReceptionInfo />
          <WeddingSchedule />
          <LoveStory/>
          <PhotoGallery />
          <Guestbook />
          <WeddingLocation />
          <RSVP />
        </div>
      )}

      {/* Kept mounted outside the condition so it starts playing immediately on tap,
          and only becomes visible once the user enters the next page */}
      <div style={{ display: opened ? "block" : "none" }}>
        <WeddingMusic play={startMusic} />
      </div>
    </main>
  );
}

export default App;
