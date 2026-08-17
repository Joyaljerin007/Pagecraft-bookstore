import React, { useState, useEffect } from 'react';
import { Mail, X, CheckCircle, Clock, Trash2, ArrowLeft, RefreshCw } from 'lucide-react';
import { EmailNotification } from '../types';
import { fetchEmails } from '../services/api';

interface SimulatedMailboxModalProps {
  isOpen: boolean;
  onClose: () => void;
  userEmail?: string;
  onTrackOrder?: (orderNumber: string) => void;
}

export const SimulatedMailboxModal: React.FC<SimulatedMailboxModalProps> = ({
  isOpen,
  onClose,
  userEmail,
  onTrackOrder
}) => {
  const [emails, setEmails] = useState<EmailNotification[]>([]);
  const [selectedEmail, setSelectedEmail] = useState<EmailNotification | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      loadEmails();
    }
  }, [isOpen]);

  const loadEmails = async () => {
    setLoading(true);
    try {
      const data = await fetchEmails(userEmail);
      setEmails(data);
      if (data.length > 0 && !selectedEmail) {
        setSelectedEmail(data[0]);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl border border-stone-200 overflow-hidden relative my-6 max-h-[88vh] flex flex-col">
        {/* Header */}
        <div className="p-5 border-b border-stone-200 flex items-center justify-between bg-stone-50">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-800">
              <Mail className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-serif text-base font-bold text-stone-900">
                Spring Mail Notifications Inbox
              </h2>
              <p className="text-[11px] text-stone-500">
                Automated transactional emails dispatched by Spring Boot mail server.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={loadEmails}
              className="p-1.5 rounded-full hover:bg-stone-200 text-stone-600 transition cursor-pointer"
              title="Refresh Inbox"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-stone-200 text-stone-600 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mailbox Split-View */}
        <div className="grid grid-cols-1 md:grid-cols-12 flex-1 overflow-hidden">
          {/* Left: Email List */}
          <div className="md:col-span-5 border-r border-stone-200 overflow-y-auto p-3 space-y-2 bg-stone-50/50">
            {emails.length === 0 ? (
              <div className="text-center p-8 text-stone-400 text-xs">
                No simulated emails dispatched yet. Place an order to receive a confirmation!
              </div>
            ) : (
              emails.map((email) => {
                const isSelected = selectedEmail?.id === email.id;
                return (
                  <div
                    key={email.id}
                    onClick={() => setSelectedEmail(email)}
                    className={`p-3.5 rounded-2xl border transition cursor-pointer text-left space-y-1 ${
                      isSelected
                        ? 'border-blue-700 bg-blue-50/80 shadow-xs'
                        : 'border-stone-200/80 hover:border-stone-300 bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-xs text-stone-900 truncate">
                        {email.to}
                      </span>
                      <span className="text-[10px] text-stone-400 font-mono">
                        {new Date(email.sentAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <h4 className="text-xs font-bold text-stone-800 line-clamp-1">
                      {email.subject}
                    </h4>
                    <span className="inline-block text-[9px] font-semibold bg-stone-100 text-stone-600 px-2 py-0.5 rounded">
                      {email.type.replace(/_/g, ' ')}
                    </span>
                  </div>
                );
              })
            )}
          </div>

          {/* Right: Email Detail View */}
          <div className="md:col-span-7 overflow-y-auto p-6 space-y-4 bg-white">
            {selectedEmail ? (
              <div className="space-y-4">
                <div className="border-b border-stone-100 pb-4">
                  <h3 className="font-serif text-lg font-bold text-stone-900">
                    {selectedEmail.subject}
                  </h3>
                  <div className="flex flex-wrap items-center justify-between text-xs text-stone-500 mt-2 gap-2">
                    <div>
                      <span>From: </span>
                      <strong className="text-stone-800">PageCraft Bookstore &lt;orders@pagecraft.com&gt;</strong>
                    </div>
                    <span className="font-mono text-[11px] text-stone-400">
                      {new Date(selectedEmail.sentAt).toLocaleString()}
                    </span>
                  </div>
                  <div className="text-xs text-stone-500 mt-0.5">
                    <span>To: </span>
                    <span className="text-stone-800">{selectedEmail.to}</span>
                  </div>
                </div>

                {/* Rendered HTML or Body */}
                <div
                  className="prose prose-stone max-w-none text-xs leading-relaxed font-sans"
                  dangerouslySetInnerHTML={{ __html: selectedEmail.body }}
                />

                {selectedEmail.orderNumber && (
                  <div className="pt-4 border-t border-stone-100">
                    <button
                      onClick={() => {
                        onClose();
                        if (onTrackOrder && selectedEmail.orderNumber) {
                          onTrackOrder(selectedEmail.orderNumber);
                        }
                      }}
                      className="bg-amber-800 hover:bg-amber-900 text-white text-xs font-bold px-4 py-2 rounded-xl transition cursor-pointer shadow-sm"
                    >
                      Track Order #{selectedEmail.orderNumber}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="h-full flex items-center justify-center text-stone-400 text-xs">
                Select an email to view its contents
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
