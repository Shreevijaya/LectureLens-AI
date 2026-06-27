import { useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { FiBookOpen, FiFileText, FiHelpCircle, FiLayers, FiMessageSquare } from 'react-icons/fi';
import DashboardHeader from '../../components/dashboard/DashboardHeader/DashboardHeader.jsx';
import DashboardStats from '../../components/dashboard/DashboardStats/DashboardStats.jsx';
import ProgressBar from '../../components/dashboard/ProgressBar/ProgressBar.jsx';
import Tabs from '../../components/dashboard/Tabs/Tabs.jsx';
import VideoDetails from '../../components/dashboard/VideoDetails/VideoDetails.jsx';
import Toast from '../../components/common/Toast/Toast.jsx';
import TranscriptCard from '../../components/transcript/TranscriptCard.jsx';
import NotesList from '../../components/notes/NotesList.jsx';
import QuizCard from '../../components/quiz/QuizCard.jsx';
import QuizResult from '../../components/quiz/QuizResult.jsx';
import FlashcardGrid from '../../components/flashcards/FlashcardGrid.jsx';
import FlashcardControls from '../../components/flashcards/FlashcardControls.jsx';
import { demoVideo, flashcards, notes, quiz, transcript } from '../../data/dummyData.js';
import './Dashboard.css';

const tabs = [
  { id: 'summary', label: 'Summary', icon: <FiFileText /> },
  { id: 'transcript', label: 'Transcript', icon: <FiMessageSquare /> },
  { id: 'notes', label: 'Notes', icon: <FiBookOpen /> },
  { id: 'quiz', label: 'Quiz', icon: <FiHelpCircle /> },
  { id: 'flashcards', label: 'Flashcards', icon: <FiLayers /> },
];

function Dashboard() {
  const [activeTab, setActiveTab] = useState('summary');
  const [answers, setAnswers] = useState({});
  const [flippedCards, setFlippedCards] = useState([]);
  const [toast, setToast] = useState('');
  const location = useLocation();

  const score = useMemo(
    () => quiz.reduce((total, item, index) => total + (answers[index] === item.answer ? 1 : 0), 0),
    [answers]
  );

  const showToast = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(''), 1800);
  };

  const copyNotes = async () => {
    const text = notes.map((note) => `${note.heading}: ${note.body}`).join('\n');
    await navigator.clipboard?.writeText(text);
    showToast('Notes copied to clipboard');
  };

  const downloadPdf = () => {
    showToast('PDF export simulated for demo');
  };

  const toggleCard = (index) => {
    setFlippedCards((current) =>
      current.includes(index) ? current.filter((item) => item !== index) : [...current, index]
    );
  };

  return (
    <main className="dashboard-page section-shell fade-in">
      <DashboardHeader onCopy={copyNotes} onDownload={downloadPdf} />
      <div className="dashboard-stack">
        <VideoDetails video={demoVideo} sourceUrl={location.state?.sourceUrl} />
        <ProgressBar value={100} />
        <DashboardStats stats={demoVideo.stats} />
        <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

        <section className="tab-panel">
          {activeTab === 'summary' && (
            <div className="summary-panel glass-card">
              <h2>Lecture Summary</h2>
              <p>{demoVideo.summary}</p>
              <div className="summary-points">
                {notes.map((note) => (
                  <span key={note.heading}>{note.heading}</span>
                ))}
              </div>
            </div>
          )}
          {activeTab === 'transcript' && <TranscriptCard items={transcript} />}
          {activeTab === 'notes' && <NotesList notes={notes} />}
          {activeTab === 'quiz' && (
            <div className="quiz-panel">
              <QuizResult score={score} total={quiz.length} />
              {quiz.map((item, index) => (
                <QuizCard
                  key={item.question}
                  item={item}
                  index={index}
                  selected={answers[index]}
                  onAnswer={(option) => setAnswers((current) => ({ ...current, [index]: option }))}
                />
              ))}
            </div>
          )}
          {activeTab === 'flashcards' && (
            <>
              <FlashcardControls onReset={() => setFlippedCards([])} />
              <FlashcardGrid cards={flashcards} flippedCards={flippedCards} onFlip={toggleCard} />
            </>
          )}
        </section>
      </div>
      <Toast message={toast} />
    </main>
  );
}

export default Dashboard;
