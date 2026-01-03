'use client';

import { useState } from 'react';
import CTAButton from '../../buttons/cta-button';
import Modal from '../../modal';
import MoodLog from '../mood-log';
import MoodModal from '../mood-modal/mood-modal';

export default function MoodSideBar() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="flex flex-col h-screen w-full max-w-80 px-6 py-4">
      <div className="relative flex-1 min-h-0">
        {/* Top gradient fade */}
        <div
          className="absolute top-0 left-0 right-0 h-30 z-10 pointer-events-none"
          style={{
            background:
              'linear-gradient(0deg, rgba(241, 245, 254, 0) 0%, #F1F5FE 100%)',
          }}
        />
        {/* Bottom gradient fade */}
        <div
          className="absolute bottom-0 left-0 right-0 h-30 z-10 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(241, 245, 254, 0) 0%, #F1F5FE 100%)',
          }}
        />
        <div className="h-full overflow-y-auto scrollbar-auto-hide">
          <MoodLog />
        </div>
      </div>
      <CTAButton text="LOG MOOD" onClick={() => setIsModalOpen(true)} />
      <Modal open={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <MoodModal onMoodCreated={() => setIsModalOpen(false)} />
      </Modal>
    </div>
  );
}
