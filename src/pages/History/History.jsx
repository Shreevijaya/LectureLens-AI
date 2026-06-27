import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiSearch } from 'react-icons/fi';
import Button from '../../components/common/Button/Button.jsx';
import Input from '../../components/common/Input/Input.jsx';
import { historyItems } from '../../data/dummyData.js';
import './History.css';

function History() {
  const [query, setQuery] = useState('');
  const results = useMemo(
    () => historyItems.filter((item) => `${item.title} ${item.topic}`.toLowerCase().includes(query.toLowerCase())),
    [query]
  );

  return (
    <main className="history-page section-shell fade-in">
      <div className="history-header">
        <div>
          <span className="eyebrow">Recent activity</span>
          <h1>Generated Lectures</h1>
        </div>
        <Input icon={<FiSearch />} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search history" />
      </div>
      <section className="history-grid">
        {results.map((item) => (
          <article className="history-card glass-card" key={item.id}>
            <img src={item.thumbnail} alt="" />
            <div>
              <span>{item.topic}</span>
              <h3>{item.title}</h3>
              <p>{item.date} - {item.progress}% complete</p>
              <Button variant="secondary">
                <Link to="/dashboard">Open Previous Result</Link>
              </Button>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

export default History;
