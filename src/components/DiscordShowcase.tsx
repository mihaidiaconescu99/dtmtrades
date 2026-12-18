"use client";

import React, { useState, useEffect, useRef } from 'react';
import { discordChannels, discordMessages, discordInviteConfig, announcementContent, strategyResources, discordMembers } from '@/data/discordShowcase';
import { Plus, Compass, MicOff, Headphones, Settings } from 'lucide-react';

const DiscordShowcase = () => {
  const [activeChannel, setActiveChannel] = useState(discordChannels[1].channels[0]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileChannelListOpen, setIsMobileChannelListOpen] = useState(true);

  const imageRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (imageRef.current) {
        const scrollY = window.scrollY;
        // Base blur is 4px, decreases as we scroll.
        // Adjust the divisor (e.g., 2000) to change how fast it unblurs.
        const blur = Math.max(0, 4 - (scrollY / 2000));
        imageRef.current.style.filter = `blur(${blur}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Initialize blur on mount
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const renderMessageContent = (msg: (typeof discordMessages)[number]) => {
    if (msg.media) {
      if (msg.media.type === 'image') {
        return (
          <div className="mt-2 overflow-hidden rounded border border-white/10 max-w-md">
            <img src={msg.media.url} alt="Discord share" className="w-full object-cover" />
          </div>
        );
      }
      if (msg.media.type === 'video') {
        return (
          <div className="mt-2 rounded border border-white/10 overflow-hidden max-w-md">
            <video
              src={msg.media.url}
              muted
              playsInline
              preload="metadata"
              className="w-full"
            />
          </div>
        );
      }
    }
    return <div className="text-white/90 mt-1 leading-relaxed">{msg.content}</div>;
  };

  const renderChannelContent = () => {
    if (activeChannel.id === 'announcements') {
      return (
        <div className="p-4 space-y-4 text-white/90">
          <p className="text-sm border-l-2 border-white/20 pl-3 italic">
            {announcementContent.note}
          </p>
          <div className="space-y-2">
            {announcementContent.roleCards.map((card, i) => (
              <div key={i} className="p-3 bg-white/5 rounded-lg border border-white/10 flex items-center justify-between">
                <span className="text-xs font-bold bg-blue-600 px-2 py-1 rounded">{card.role}</span>
                <span className="text-xs text-white/60">{card.assignedTo}</span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (activeChannel.id === 'strategy') {
      return (
        <div className="p-4 space-y-4 text-white/90">
          <p className="text-sm text-white/60 mb-2">Resource & Education:</p>
          <div className="p-4 bg-white/5 rounded-lg border border-white/10">
            <p className="text-sm font-bold mb-2">PB Trading - ICT / PD-arrays / Rejection Blocks</p>
            <a
              href={strategyResources[0].url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 text-sm hover:underline"
            >
              {strategyResources[0].url}
            </a>
          </div>
        </div>
      );
    }

    return (
      <div className="flex-1 overflow-y-auto p-4 space-y-6 scroll-smooth">
        {discordMessages.map((msg) => (
          <div key={msg.id} className="flex space-x-4 group">
            <div className="w-10 h-10 bg-white/10 rounded-full flex-shrink-0" />
            <div className="flex-1">
              <div className="flex items-center space-x-2">
                <span className="font-bold text-white hover:underline cursor-pointer">{msg.author}</span>
                <span className="text-[10px] text-white/50">{msg.time}</span>
              </div>
              {renderMessageContent(msg)}
              {msg.reactions && (
                <div className="flex space-x-1 mt-2">
                  {msg.reactions.map((emoji, i) => (
                    <span key={i} className="text-xs bg-white/10 px-1.5 py-0.5 rounded-full border border-white/5">
                      {emoji}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        <div className="flex items-center space-x-4 opacity-30">
          <div className="w-10 h-10 bg-white/10 rounded-full" />
          <div className="flex-1">
            <div className="text-white/90">
              <span className="font-bold text-white mr-2">DTM Trades</span>
              <span className="text-white/50 italic">Type your message...</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section className="mobile-order-discord relative flex flex-col items-center overflow-hidden bg-[#000000] px-4 py-16">
      <div className="mobile-discord-flow md:hidden">
        <div className="mobile-landing-hero">
          <p className="mobile-landing-eyebrow">THE DTMTRADES COMMUNITY</p>
          <h1>Welcome to Dtmtrades</h1>
          <p className="mobile-landing-description">Trade the IFVG model with a community focused on learning, discipline, and consistent execution.</p>
          <a href="https://discord.gg/XKWYSRdGZW" target="_blank" rel="noopener noreferrer" className="mobile-landing-cta">
            Join Discord <span aria-hidden="true">›</span>
          </a>
        </div>
        <div className="mobile-discord-window">
          <div className="mobile-discord-rail" aria-hidden="true">
            <div className="mobile-server-orb mobile-server-orb-active">D</div>
            <div className="mobile-server-orb">NQ</div>
            <div className="mobile-server-orb">IF</div>
            <div className="mobile-server-add">+</div>
          </div>
          <div className="mobile-discord-content">
            <div className="mobile-discord-banner">
              <div className="mobile-discord-banner-mark">DTM</div>
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-white/60">Trading community</p>
                <h2 className="mt-1 text-sm font-bold text-white">Dtmtrades Community</h2>
              </div>
            </div>
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
              <div
                className={`flex flex-row h-full transition-all duration-300 ease-in-out ${isMobileChannelListOpen ? 'w-full' : 'w-full'}`}
                style={{ transitionProperty: 'width' }}
              >
                {isMobileChannelListOpen ? (
                  <>
                    <div className="mobile-channel-list w-[75%] border-r border-white/10 overflow-y-auto scroll-smooth transition-all duration-300" aria-label="Discord channels">
                      {discordChannels.map((category) => (
                        <div key={category.category} className="mobile-channel-category">
                          <h3>{category.category}</h3>
                          <div className="space-y-0.5">
                            {category.channels.map((channel) => (
                              <button
                                type="button"
                                className={`mobile-channel-row w-full text-left ${activeChannel.id === channel.id ? 'mobile-channel-row-active' : ''}`}
                                key={channel.id}
                                aria-label={`Open ${channel.name} preview`}
                                onClick={() => {
                                  setActiveChannel(channel);
                                  setIsMobileChannelListOpen(false);
                                }}
                              >
                                <span className="mobile-channel-type" aria-hidden="true">{channel.type === 'voice' ? '◖' : '#'}</span>
                                <span className="min-w-0 flex-1 truncate">{channel.name}</span>
                                {channel.id === 'general' && <span className="mobile-channel-badge">3</span>}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                    <div
                      className="w-[25%] bg-[#313338] overflow-hidden border-r border-white/5 transition-all duration-300"
                      onClick={() => setIsMobileChannelListOpen(false)}
                    >
                      <div className="mobile-discord-blurred-messages" aria-hidden="true">
                        {[0, 1, 2, 3].map((item) => (
                          <div className="mobile-discord-message-shape" key={item}>
                            <span className="mobile-discord-message-avatar" />
                            <span className="mobile-discord-message-lines"><i /><i /><i /></span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="flex-1 w-full relative h-full transition-all duration-300">
                    <div className="mobile-discord-mobile-header">
                      <span className="truncate text-xs font-semibold"># {activeChannel.name}</span>
                      <span className="shrink-0 text-[10px] text-white/45">Community chat</span>
                    </div>
                    <div className="mobile-discord-gated-chat flex-1 overflow-hidden" aria-label="Locked chat preview">
                      <div className="mobile-discord-blurred-messages" aria-hidden="true">
                        {[0, 1, 2, 3].map((item) => (
                          <div className="mobile-discord-message-shape" key={item}>
                            <span className="mobile-discord-message-avatar" />
                            <span className="mobile-discord-message-lines"><i /><i /><i /></span>
                          </div>
                        ))}
                      </div>
                      <div className="mobile-discord-gate">
                        <p>For full access join our real Discord server</p>
                        <a href="https://discord.gg/XKWYSRdGZW" target="_blank" rel="noopener noreferrer">Join Discord</a>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
            <div className="mobile-discord-user">
              <span className="mobile-discord-avatar" aria-hidden="true">D</span>
              <span className="mobile-discord-user-copy">
                <span className="truncate text-xs font-semibold text-white">Dtmtrades</span>
                <span className="mobile-user-presence"><span className="mobile-online-dot" />Online</span>
              </span>
              <span className="mobile-discord-user-controls" aria-hidden="true">
                <MicOff />
                <Headphones />
                <Settings />
              </span>
            </div>
          </div>
        </div>
        <div className="mobile-false-ending" aria-hidden="true" />

        <div className="relative w-full overflow-hidden">
          <img
            ref={imageRef}
            src="/22.jpeg"
            alt="Workspace Background"
            className="w-full h-auto object-cover"
            style={{
              marginTop: '260px',
              filter: 'blur(4px)',
              transition: 'filter 0.3s ease'
            }}
          />
        </div>
      </div>

      <div className="hidden md:contents">
      <div className="relative w-full max-w-5xl mt-10">
        <div className="absolute -inset-1 bg-white/5 rounded-2xl blur-xl" />
        <div className="relative bg-[#1e1f22] rounded-2xl border border-white/10 shadow-2xl flex h-[600px] overflow-hidden">

          {/* --- Far-left server rail --- */}
          <div className="w-20 bg-[#111214] flex flex-col items-center py-3 space-y-3 border-r border-white/5">
            <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center cursor-pointer hover:bg-white/20 transition-colors">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" /></svg>
            </div>
            <div className="w-12 h-12 bg-[#5865f2] rounded-2xl flex items-center justify-center cursor-pointer">
              <span className="font-bold text-white text-xl">D</span>
            </div>
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center border border-white/5">
                <div className="w-8 h-8 rounded-lg bg-white/10" />
              </div>
            ))}
            <button className="w-12 h-12 bg-[#2b2d31] text-[#f2f3f5] flex items-center justify-center rounded-[16px] hover:rounded-[12px] transition-all">
              <Plus className="w-6 h-6" />
            </button>
            <button className="w-12 h-12 bg-[#2b2d31] text-[#f2f3f5] flex items-center justify-center rounded-[16px] hover:rounded-[12px] transition-all">
              <Compass className="w-6 h-6" />
            </button>
          </div>

          {/* --- Channel Sidebar --- */}
          <div className="w-64 bg-[#2b2d31] flex flex-col border-r border-white/5">
            <div className="p-4 shadow-sm flex justify-between items-center border-b border-white/5">
              <span className="font-bold text-white text-lg">DTM&apos;s trading server</span>
              <svg className="w-4 h-4 text-white/60" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7" /></svg>
            </div>
            <div className="flex-1 overflow-y-auto p-2 space-y-6 custom-scrollbar">
              {discordChannels.map((cat, i) => (
                <div key={i} className="space-y-1">
                  <h3 className="text-[12px] font-bold text-white/50 uppercase px-2 mb-1">{cat.category}</h3>
                  <div className="space-y-0.5">
                    {cat.channels.map(chan => (
                      <div
                        key={chan.id}
                        onClick={() => setActiveChannel(chan)}
                        className={`flex items-center px-2 py-1.5 rounded cursor-pointer text-sm transition-colors ${
                          activeChannel.id === chan.id ? 'bg-white/10 text-white' : 'text-white/60 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        <span className="mr-2">{chan.type === 'voice' ? '🔊' : '#'}</span>
                        {chan.name}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* User Panel - Pinned */}
            <div className="p-2 bg-[#1e1f22] flex items-center space-x-3 border-t border-white/5 shrink-0">
              <div className="relative">
                <div className="w-8 h-8 bg-white/10 rounded-full" />
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-[#1e1f22] rounded-full" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-bold text-white truncate">DTM Trades</div>
                <div className="text-[10px] text-white/50 truncate">dtmtrades</div>
              </div>
              <div className="flex space-x-1 text-white/60">
                <button className="p-1 hover:text-white"><MicOff className="w-4 h-4" /></button>
                <button className="p-1 hover:text-white"><Headphones className="w-4 h-4" /></button>
                <button className="p-1 hover:text-white"><Settings className="w-4 h-4" /></button>
              </div>
            </div>
          </div>

          {/* --- Main Chat Pane --- */}
          <div className="flex-1 flex flex-col bg-[#313338] overflow-hidden relative">
            {/* Chat Header */}
            <div className="h-12 px-4 flex items-center justify-between border-b border-white/5">
              <div className="flex items-center space-x-2">
                <span className="text-white font-bold"># {activeChannel.name}</span>
                <span className="text-white/40 text-xs">| Community Chat</span>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  className="bg-[#1e1f22] rounded px-3 py-1 text-sm text-white border border-white/10 focus:outline-none focus:border-white/30"
                  placeholder="Search DTM's trading server"
                />
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6 scroll-smooth">
              {renderChannelContent()}
            </div>

            {/* Input Bar */}
            <div className="p-4">
              <div className="bg-[#383a40] rounded-lg px-4 py-3 flex items-center space-x-3">
                <div className="text-white/50">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-3 14H7v-2h6v2zm0-4H7v-2h6v2zm0-4H7V6h6v2z" /></svg>
                </div>
                <input
                  className="bg-transparent flex-1 text-white outline-none"
                  placeholder={`Message #${activeChannel.name}`}
                />
              </div>
            </div>

            {/* Full-Window Gate Overlay */}
            {activeChannel.isGated && (
              <div className="absolute inset-0 bg-black/80 backdrop-blur-xl flex flex-col items-center justify-center p-8 text-center border border-white/10">
                <p className="text-white text-2xl font-bold mb-6">For full access join our real Discord server</p>
                <a
                  href={discordInviteConfig.url}
                  className="px-8 py-4 bg-[#5865f2] text-white font-bold rounded-full hover:bg-[#4752c4] transition-all hover:scale-105 active:scale-95"
                >
                  Join Discord
                </a>
              </div>
            )}
          </div>

          {/* --- Members Sidebar --- */}
          <div className="w-60 bg-[#1e1f22] flex flex-col border-l border-white/5">
            <div className="p-4 border-b border-white/5">
              <h3 className="text-white font-bold text-sm">Members</h3>
            </div>
            <div className="flex-1 overflow-y-auto p-2 space-y-4">
              {/* Owner Section */}
              <div className="space-y-2">
                <h4 className="text-[10px] font-bold text-white/40 uppercase px-2 mb-1">Owner</h4>
                <div className="flex items-center space-x-3 px-2 py-1 rounded hover:bg-white/5 cursor-pointer group">
                  <div className="relative">
                    <div className="w-8 h-8 bg-white/10 rounded-full" />
                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-[#1e1f22] rounded-full" />
                  </div>
                  <span className="text-sm font-bold text-[#e91e63] group-hover:underline">DTM Trades</span>
                </div>
              </div>

              {/* Bot Section */}
              <div className="space-y-2">
                <h4 className="text-[10px] font-bold text-white/40 uppercase px-2 mb-1">Bot</h4>
                <div className="flex items-center space-x-3 px-2 py-1 rounded hover:bg-white/5 cursor-pointer group">
                  <div className="relative">
                    <div className="w-8 h-8 bg-white/10 rounded-full" />
                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-[#1e1f22] rounded-full" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-[#38bdf8]">Sapphire</span>
                    <span className="text-[8px] text-white/40">APP</span>
                  </div>
                </div>
              </div>

              {/* Members Section */}
              <div className="space-y-2">
                <h4 className="text-[10px] font-bold text-white/40 uppercase px-2 mb-1">Members</h4>
                <div className="space-y-1">
                  {discordMembers.filter(m => m.role === 'member').map((m, i) => (
                    <div key={i} className="flex items-center space-x-3 px-2 py-1 rounded hover:bg-white/5 cursor-pointer group">
                      <div className="relative">
                        <div className="w-8 h-8 bg-white/10 rounded-full" />
                        <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 border-2 border-[#1e1f22] rounded-full ${
                          m.status === 'online' ? 'bg-green-500' : m.status === 'idle' ? 'bg-yellow-500' : m.status === 'dnd' ? 'bg-red-500' : 'bg-gray-500'
                        }`} />
                      </div>
                      <span className="text-sm font-medium text-white/80 group-hover:text-white">{m.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Offline Section */}
              <div className="space-y-2 pt-2 border-t border-white/5">
                <h4 className="text-[10px] font-bold text-white/40 uppercase px-2 mb-1">Offline</h4>
                <div className="space-y-1">
                  {discordMembers.filter(m => m.status === 'offline').map((m, i) => (
                    <div key={i} className="flex items-center space-x-3 px-2 py-1 rounded opacity-50">
                      <div className="relative">
                        <div className="w-8 h-8 bg-white/10 rounded-full" />
                        <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-gray-500 border-2 border-[#1e1f22] rounded-full" />
                      </div>
                      <span className="text-sm font-medium text-white/50">{m.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* CTA Section */}
      <div className="mt-12 text-center max-w-2xl">
        <p className="text-white/80 text-lg mb-6">
          Trade alongside people who actually get it — real setups, honest recaps, zero noise.
        </p>
        <a
          href={discordInviteConfig.url}
          className="inline-flex items-center px-8 py-4 bg-[#5865f2] text-white font-bold rounded-full hover:bg-[#4752c4] transition-all hover:scale-105 active:scale-95"
        >
          Join Discord
        </a>
      </div>
      </div>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(0,0,0,0.2);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255,255,255,0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255,255,255,0.2);
        }
      `}</style>
    </section>
  );
};

export default DiscordShowcase;
