import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Folder, FolderOpen, ChevronDown, ArrowUpRight, Clock } from 'lucide-react';
import { SERVICE_FOLDERS } from '../data/siteData';

export function ServiceFolders() {
  const [openFolderId, setOpenFolderId] = useState<string | null>('wedding-marriage');

  const toggleFolder = (id: string) => {
    setOpenFolderId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {SERVICE_FOLDERS.map((folder) => {
        const isOpen = openFolderId === folder.id;
        return (
          <article
            key={folder.id}
            className={`group flex flex-col overflow-hidden rounded-2xl border transition-all duration-300 ${
              isOpen
                ? 'border-[#B6935A] bg-[#FAF7F2] shadow-[0_20px_48px_-20px_rgba(35,32,29,0.18)]'
                : 'border-[#DFD3C0] bg-[#FAF7F2]/90 hover:-translate-y-0.5 hover:border-[#B6935A]/70'
            }`}
          >
            {/* Folder Tab Header */}
            <button
              type="button"
              onClick={() => toggleFolder(folder.id)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between border-b border-[#EAE0D0] bg-gradient-to-r from-[#F2F5EC] via-[#F7F2E4] to-[#F5EFE6] px-5 py-3.5 text-left transition-colors hover:from-[#EAEFE2]"
            >
              <div className="flex items-center gap-2.5">
                {isOpen ? (
                  <FolderOpen className="h-4 w-4 shrink-0 text-[#9A7944]" />
                ) : (
                  <Folder className="h-4 w-4 shrink-0 text-[#9A7944]" />
                )}
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6E5D4F]">
                  {folder.badge}
                </span>
              </div>
              <ChevronDown
                className={`h-4 w-4 text-[#6E5D4F] transition-transform duration-300 ${
                  isOpen ? 'rotate-180 text-[#9A7944]' : ''
                }`}
              />
            </button>

            {/* Thumbnail */}
            <button
              type="button"
              onClick={() => toggleFolder(folder.id)}
              className="relative h-48 w-full overflow-hidden bg-[#EAE0D0] text-left focus:outline-none"
            >
              <img
                src={folder.image}
                alt={folder.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#23201D]/60 via-transparent to-transparent" />
              <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between text-[#FAF7F2]">
                <h3 className="font-serif text-xl font-semibold leading-tight sm:text-2xl">
                  {folder.title}
                </h3>
              </div>
            </button>

            {/* Body + Expandable Bullet Points */}
            <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
              <div>
                <p className="text-sm leading-relaxed text-[#4A443E]">
                  {folder.shortDescription}
                </p>

                {isOpen && (
                  <div className="mt-4 rounded-xl border border-[#DFD3C0]/80 bg-[#F5EFE6]/70 p-4 animate-fade-up">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9A7944]">
                      Events &amp; Deliverables Inside
                    </p>
                    <ul className="mt-2.5 space-y-2">
                      {folder.events.map((ev) => (
                        <li
                          key={ev}
                          className="flex items-start gap-2.5 text-sm font-medium text-[#23201D]"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9A7944]" />
                          <span>{ev}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#EAE0D0] pt-4">
                <span className="inline-flex items-center gap-1.5 text-xs text-[#6E5D4F]">
                  <Clock className="h-3.5 w-3.5 shrink-0 text-[#9A7944]" />
                  {folder.turnaround}
                </span>
                <div className="flex shrink-0 items-center gap-3">
                  <button
                    type="button"
                    onClick={() => toggleFolder(folder.id)}
                    className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6E5D4F] hover:text-[#23201D]"
                  >
                    {isOpen ? 'Close' : 'Open Folder'}
                  </button>
                  <Link
                    to={`/booking?event=${encodeURIComponent(folder.title)}`}
                    className="inline-flex items-center gap-1 rounded-full bg-[#23201D] px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-[#FAF7F2] transition-colors hover:bg-[#3A342F]"
                  >
                    Book
                    <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
