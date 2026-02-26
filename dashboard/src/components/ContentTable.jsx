import { TYPE_META } from '../App';

const TYPE_ORDER = ['cookbook', 'tweet', 'linkedin', 'blog_technical', 'blog_coding', 'snippet', 'guide'];

export default function ContentTable({ rows, week, onSnippetClick, onFileOpen, onViewPairedTweet }) {
    const groups = TYPE_ORDER
        .map(type => ({ type, items: rows.filter(r => r.type === type) }))
        .filter(g => g.items.length > 0);

    return (
        <div className="content-section">
            {groups.map(({ type, items }) => {
                const meta = TYPE_META[type] || { icon: '📄', label: type, color: '#888' };
                return (
                    <div key={type} className="type-group">
                        <div className="type-group-header">
                            <span
                                className="type-badge"
                                style={{
                                    background: `${meta.color}18`,
                                    color: meta.color,
                                    border: `1px solid ${meta.color}40`,
                                }}
                            >
                                {meta.icon} {meta.label}
                            </span>
                            <span className="type-count">{items.length} file{items.length > 1 ? 's' : ''}</span>
                        </div>

                        <table className="content-table">
                            <thead>
                                <tr>
                                    <th>Title</th>
                                    <th>Filename</th>
                                    <th>Date</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {items.map((row, i) => {
                                    const ext = row.filename.split('.').pop().toLowerCase();
                                    const canView = ['md', 'ipynb'].includes(ext);
                                    return (
                                        <tr key={i}>
                                            <td className="title-cell">{row.title}</td>
                                            <td className="file-cell">{row.filename}</td>
                                            <td className="date-cell">{row.date}</td>
                                            <td>
                                                <div className="action-cell">
                                                    {canView ? (
                                                        <button
                                                            className="btn-view"
                                                            onClick={() => onFileOpen(row)}
                                                        >
                                                            {ext === 'ipynb' ? '📓 Open Notebook' : '📄 View'}
                                                        </button>
                                                    ) : (
                                                        <a
                                                            className="btn-view"
                                                            href={`/output/${week}/${getRelPath(row)}`}
                                                            target="_blank"
                                                            rel="noreferrer"
                                                        >
                                                            📂 Open
                                                        </a>
                                                    )}

                                                    {row.image_html_path && (
                                                        <button
                                                            className="btn-image"
                                                            onClick={() => onSnippetClick(row, row.image_html_path)}
                                                        >
                                                            🖼 Preview Style 1
                                                        </button>
                                                    )}
                                                    {row.image_html_path_v2 && (
                                                        <button
                                                            className="btn-image"
                                                            style={{ marginLeft: '8px' }}
                                                            onClick={() => onSnippetClick(row, row.image_html_path_v2)}
                                                        >
                                                            🖼 Preview Style 2
                                                        </button>
                                                    )}
                                                    {row.type === 'snippet' && (
                                                        <button
                                                            className="btn-view"
                                                            style={{ marginLeft: '8px', background: '#e0f2fe', color: '#0369a1', border: '1px solid #bae6fd' }}
                                                            onClick={() => onViewPairedTweet(row)}
                                                        >
                                                            🐦 View Tweet
                                                        </button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                );
            })}
        </div>
    );
}

function getRelPath(row) {
    const parts = row.filepath.split('/');
    return parts.slice(2).join('/');
}
