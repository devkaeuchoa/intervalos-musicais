import { CHROMATIC } from '../data/musicTheory.js';

const INTERVALS = [
  { label: "2m", semi: 1 },
  { label: "2M", semi: 2 },
  { label: "3m", semi: 3 },
  { label: "3M", semi: 4 },
  { label: "4J", semi: 5 },
  { label: "T",  semi: 6, tritone: true }, // 4A / 5d
  { label: "5J", semi: 7 },
  { label: "5A·6m", semi: 8 },
  { label: "6M", semi: 9 },
  { label: "7m", semi: 10 },
  { label: "7M", semi: 11 },
];

export default function ChromaticTable() {
  return (
    <table className="chromatic-table">
      <thead>
        <tr>
          <th>Raiz</th>
          {INTERVALS.map(iv => (
            <th key={iv.label} className={iv.tritone ? 'td-tritone' : undefined}>{iv.label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {CHROMATIC.map(root => {
          const rootIdx = CHROMATIC.indexOf(root);
          return (
            <tr key={root}>
              <td>{root}</td>
              {INTERVALS.map(iv => {
                const note = CHROMATIC[(rootIdx + iv.semi) % 12];
                return (
                  <td key={iv.label} className={iv.tritone ? 'cell-tritone' : undefined}>{note}</td>
                );
              })}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
