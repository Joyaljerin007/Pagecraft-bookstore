import React, { useState } from 'react';
import {
  Users,
  BookOpen,
  Calendar,
  MessageSquare,
  CheckCircle,
  Plus,
  Sparkles,
  ArrowRight,
  Flame,
  Bookmark
} from 'lucide-react';
import { BookClub, ReadingList, Book } from '../types';

interface BookClubViewProps {
  bookClubs: BookClub[];
  readingLists: ReadingList[];
  allBooks: Book[];
  onSelectBook: (book: Book) => void;
  onJoinClub: (clubId: string) => void;
  userJoinedClubIds: string[];
}

export const BookClubView: React.FC<BookClubViewProps> = ({
  bookClubs,
  readingLists: initialReadingLists,
  allBooks,
  onSelectBook,
  onJoinClub,
  userJoinedClubIds
}) => {
  const [activeTab, setActiveTab] = useState<'clubs' | 'reading-lists'>('clubs');
  const [readingLists, setReadingLists] = useState<ReadingList[]>(initialReadingLists);
  const [newDiscussionMsg, setNewDiscussionMsg] = useState<{ [clubId: string]: string }>({});
  const [clubsState, setClubsState] = useState<BookClub[]>(bookClubs);

  // New Reading List Modal State
  const [newListTitle, setNewListTitle] = useState('');
  const [newListDesc, setNewListDesc] = useState('');
  const [isCreatingList, setIsCreatingList] = useState(false);

  const handlePostComment = (clubId: string) => {
    const text = newDiscussionMsg[clubId];
    if (!text || !text.trim()) return;

    setClubsState((prev) =>
      prev.map((c) => {
        if (c.id === clubId) {
          const newThread = {
            id: `th-${Date.now()}`,
            userName: 'You (Sophia Bennett)',
            userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
            topic: 'Reader Reflection',
            comment: text.trim(),
            date: 'Just now',
            likes: 1
          };
          return {
            ...c,
            discussions: [newThread, ...c.discussions]
          };
        }
        return c;
      })
    );

    setNewDiscussionMsg((prev) => ({ ...prev, [clubId]: '' }));
  };

  const handleToggleReadingItem = (listId: string, bookId: string) => {
    setReadingLists((prev) =>
      prev.map((list) => {
        if (list.id === listId) {
          const updatedItems = list.items.map((item) =>
            item.bookId === bookId
              ? {
                  ...item,
                  status: (item.status === 'COMPLETED' ? 'WANT_TO_READ' : 'COMPLETED') as any
                }
              : item
          );
          return { ...list, items: updatedItems };
        }
        return list;
      })
    );
  };

  const handleCreateNewList = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newListTitle.trim()) return;

    const sampleBooks = allBooks.slice(0, 2);
    const newList: ReadingList = {
      id: `rl-${Date.now()}`,
      userId: 'usr-customer-1',
      title: newListTitle.trim(),
      description: newListDesc.trim() || 'Custom curated list of must-read books.',
      isPublic: true,
      items: sampleBooks.map((b) => ({
        bookId: b.id,
        book: b,
        addedAt: new Date().toISOString().split('T')[0],
        status: 'WANT_TO_READ'
      }))
    };

    setReadingLists([newList, ...readingLists]);
    setNewListTitle('');
    setNewListDesc('');
    setIsCreatingList(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in duration-200">
      {/* Header Banner */}
      <div className="bg-stone-900 text-stone-100 rounded-3xl p-6 sm:p-10 shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
            <Users className="w-4 h-4" /> Community &amp; Literary Circles
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight mb-3">
            Book Clubs &amp; Reading Lists
          </h1>
          <p className="text-stone-300 text-xs sm:text-sm leading-relaxed">
            Connect with global literature enthusiasts, participate in monthly curated book discussions, and track your seasonal reading goals.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-stone-200 gap-6 text-sm font-bold">
        <button
          onClick={() => setActiveTab('clubs')}
          className={`pb-3 flex items-center gap-2 transition cursor-pointer ${
            activeTab === 'clubs'
              ? 'text-amber-900 border-b-2 border-amber-800'
              : 'text-stone-500 hover:text-stone-800'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Active Book Clubs ({clubsState.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('reading-lists')}
          className={`pb-3 flex items-center gap-2 transition cursor-pointer ${
            activeTab === 'reading-lists'
              ? 'text-amber-900 border-b-2 border-amber-800'
              : 'text-stone-500 hover:text-stone-800'
          }`}
        >
          <Bookmark className="w-4 h-4" />
          <span>Reading Goals &amp; Lists ({readingLists.length})</span>
        </button>
      </div>

      {/* TAB 1: BOOK CLUBS */}
      {activeTab === 'clubs' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {clubsState.map((club) => {
            const isJoined = userJoinedClubIds.includes(club.id);
            return (
              <div
                key={club.id}
                className="bg-white rounded-3xl border border-stone-200 p-6 shadow-sm space-y-6 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Top Club Meta */}
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="text-[11px] font-bold text-amber-800 uppercase tracking-wider block">
                        {club.genre} Circle
                      </span>
                      <h2 className="font-serif text-xl font-bold text-stone-900 mt-0.5">
                        {club.name}
                      </h2>
                    </div>
                    <button
                      onClick={() => onJoinClub(club.id)}
                      className={`text-xs font-bold px-4 py-2 rounded-xl transition cursor-pointer shadow-xs ${
                        isJoined
                          ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                          : 'bg-amber-800 hover:bg-amber-900 text-white'
                      }`}
                    >
                      {isJoined ? '✓ Member of Club' : '+ Join Book Club'}
                    </button>
                  </div>

                  <p className="text-xs text-stone-600 leading-relaxed">{club.description}</p>

                  <div className="flex items-center gap-4 text-xs text-stone-500 bg-stone-50 p-3 rounded-2xl border border-stone-100">
                    <span className="flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-amber-800" />
                      <strong>{club.membersCount}</strong> Readers
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-amber-800" />
                      Next Meeting: <strong>{club.nextMeetingDate}</strong>
                    </span>
                  </div>

                  {/* Current Month's Selected Book */}
                  {club.currentBook && (
                    <div className="p-4 bg-amber-50/70 border border-amber-200 rounded-2xl flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={club.currentBook.coverImage}
                          alt={club.currentBook.title}
                          className="w-12 h-16 object-cover rounded shadow-xs"
                        />
                        <div>
                          <span className="text-[10px] font-bold text-amber-900 uppercase block">
                            Current Monthly Reading Pick
                          </span>
                          <h4 className="text-xs font-bold text-stone-900">
                            {club.currentBook.title}
                          </h4>
                          <p className="text-[11px] text-stone-600">{club.currentBook.author}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => onSelectBook(club.currentBook!)}
                        className="text-xs font-bold text-amber-800 hover:text-amber-950 flex items-center gap-1 cursor-pointer whitespace-nowrap"
                      >
                        <span>View Book</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                  {/* Discussion Thread */}
                  <div className="space-y-3 pt-2">
                    <h3 className="text-xs font-bold text-stone-700 uppercase tracking-wider flex items-center gap-1.5">
                      <MessageSquare className="w-3.5 h-3.5 text-amber-800" />
                      <span>Reader Discussion ({club.discussions.length})</span>
                    </h3>

                    <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
                      {club.discussions.map((d) => (
                        <div key={d.id} className="p-3 bg-stone-50 rounded-xl border border-stone-200/70 text-xs">
                          <div className="flex items-center justify-between mb-1">
                            <div className="flex items-center gap-2">
                              <img
                                src={d.userAvatar}
                                alt={d.userName}
                                className="w-5 h-5 rounded-full object-cover"
                              />
                              <span className="font-bold text-stone-800">{d.userName}</span>
                            </div>
                            <span className="text-[10px] text-stone-400">{d.date}</span>
                          </div>
                          <p className="text-stone-600 leading-relaxed">{d.comment}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Add Comment Input */}
                <div className="flex gap-2 pt-2 border-t border-stone-100">
                  <input
                    type="text"
                    value={newDiscussionMsg[club.id] || ''}
                    onChange={(e) =>
                      setNewDiscussionMsg({ ...newDiscussionMsg, [club.id]: e.target.value })
                    }
                    placeholder="Share your thought on the reading..."
                    className="flex-1 text-xs p-2.5 bg-stone-50 border border-stone-300 rounded-xl outline-none focus:bg-white focus:border-amber-800"
                  />
                  <button
                    onClick={() => handlePostComment(club.id)}
                    className="bg-amber-800 hover:bg-amber-900 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition cursor-pointer shadow-xs"
                  >
                    Post
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 2: READING LISTS */}
      {activeTab === 'reading-lists' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-serif text-2xl font-bold text-stone-900">Your Reading Lists</h2>
              <p className="text-xs text-stone-500 mt-0.5">
                Curate custom book collections and track completed literary milestones.
              </p>
            </div>
            <button
              onClick={() => setIsCreatingList(true)}
              className="bg-amber-800 hover:bg-amber-900 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition cursor-pointer flex items-center gap-1.5 shadow-sm"
            >
              <Plus className="w-4 h-4" /> Create Reading List
            </button>
          </div>

          {/* New List Form Modal */}
          {isCreatingList && (
            <form
              onSubmit={handleCreateNewList}
              className="p-5 bg-white rounded-3xl border border-stone-200 shadow-md space-y-3 text-xs max-w-lg"
            >
              <h3 className="font-serif text-base font-bold text-stone-900">
                New Custom Reading List
              </h3>
              <div>
                <label className="block text-stone-700 font-semibold mb-1">List Title *</label>
                <input
                  type="text"
                  value={newListTitle}
                  onChange={(e) => setNewListTitle(e.target.value)}
                  placeholder="e.g. Masterpieces of 20th Century Fiction"
                  required
                  className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-xl outline-none focus:border-amber-800"
                />
              </div>
              <div>
                <label className="block text-stone-700 font-semibold mb-1">Description</label>
                <input
                  type="text"
                  value={newListDesc}
                  onChange={(e) => setNewListDesc(e.target.value)}
                  placeholder="What is the focus of this collection?"
                  className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-xl outline-none focus:border-amber-800"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsCreatingList(false)}
                  className="px-3 py-1.5 text-stone-500 font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-amber-800 text-white font-bold px-4 py-1.5 rounded-xl cursor-pointer"
                >
                  Create List
                </button>
              </div>
            </form>
          )}

          {/* List of Reading Lists */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {readingLists.map((list) => {
              const completedCount = list.items.filter((i) => i.status === 'COMPLETED').length;
              const totalItems = list.items.length;
              const progress = totalItems > 0 ? (completedCount / totalItems) * 100 : 0;

              return (
                <div
                  key={list.id}
                  className="bg-white rounded-3xl border border-stone-200 p-6 shadow-sm space-y-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-serif text-lg font-bold text-stone-900">{list.title}</h3>
                      <p className="text-xs text-stone-500 mt-0.5">{list.description}</p>
                    </div>
                    <span className="text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-full whitespace-nowrap">
                      {completedCount}/{totalItems} Read
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div className="w-full bg-stone-100 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-emerald-600 h-full rounded-full transition-all duration-500"
                      style={{ width: `${progress}%` }}
                    />
                  </div>

                  {/* Items in List */}
                  <div className="divide-y divide-stone-100">
                    {list.items.map((item) => {
                      const isComplete = item.status === 'COMPLETED';
                      return (
                        <div
                          key={item.bookId}
                          className="py-3 flex items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => handleToggleReadingItem(list.id, item.bookId)}
                              className={`p-1 rounded-lg transition cursor-pointer ${
                                isComplete
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-stone-100 text-stone-400 hover:text-emerald-700'
                              }`}
                            >
                              <CheckCircle className="w-5 h-5" />
                            </button>
                            <img
                              src={item.book?.coverImage}
                              alt={item.book?.title}
                              className="w-9 h-12 object-cover rounded shadow-2xs"
                            />
                            <div>
                              <h4
                                onClick={() => item.book && onSelectBook(item.book)}
                                className={`text-xs font-bold cursor-pointer hover:text-amber-800 transition ${
                                  isComplete ? 'line-through text-stone-400' : 'text-stone-900'
                                }`}
                              >
                                {item.book?.title}
                              </h4>
                              <p className="text-[11px] text-stone-500">{item.book?.author}</p>
                            </div>
                          </div>

                          <span className="text-[10px] font-semibold text-stone-400">
                            {isComplete ? 'Finished' : 'Reading Target'}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
