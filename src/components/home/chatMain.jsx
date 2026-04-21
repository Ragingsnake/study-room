import { useEffect, useMemo, useState } from 'react';
import { addDoc, collection, onSnapshot, orderBy, query, serverTimestamp } from 'firebase/firestore';
import { db } from '../dblibs/firebase-config';
import { useUserStore } from '../dblibs/userStore';
import './chatMain.css';
import React from 'react';

export const ChatMain = () => {
    const { currentUser } = useUserStore();
    const [messages, setMessages] = useState([]);
    const [draftMessage, setDraftMessage] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [isLoadingMessages, setIsLoadingMessages] = useState(true);
    const [chatError, setChatError] = useState('');

    useEffect(() => {
        const messagesRef = collection(db, 'chatRooms', 'global', 'messages');
        const q = query(messagesRef, orderBy('createdAt', 'asc'));

        const unsub = onSnapshot(
            q,
            (snapshot) => {
                const nextMessages = snapshot.docs.map((doc) => ({
                    id: doc.id,
                    ...doc.data(),
                }));

                setMessages(nextMessages);
                setIsLoadingMessages(false);
                setChatError('');
            },
            () => {
                setIsLoadingMessages(false);
                setChatError('Could not load chat messages. Check your Firestore rules and try again.');
            }
        );

        return () => unsub();
    }, []);

    const filteredMessages = useMemo(() => {
        const keyword = searchTerm.trim().toLowerCase();
        if (!keyword) return messages;

        return messages.filter((message) => {
            const messageText = (message.text || '').toLowerCase();
            const sender = (message.username || '').toLowerCase();
            return messageText.includes(keyword) || sender.includes(keyword);
        });
    }, [messages, searchTerm]);

    const lastMessage = filteredMessages[filteredMessages.length - 1];
    const currentUserId = currentUser?.id || '';

    const formatMessageTime = (createdAt) => {
        if (!createdAt || !createdAt.toDate) return 'just now';

        return createdAt.toDate().toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    const handleSendMessage = async () => {
        const message = draftMessage.trim();

        if (!message || !currentUser) return;

        try {
            setChatError('');
            await addDoc(collection(db, 'chatRooms', 'global', 'messages'), {
                text: message,
                uid: currentUser.id,
                username: currentUser.username || 'Anonymous',
                avatar: currentUser.avatar || '',
                createdAt: serverTimestamp(),
            });
            setDraftMessage('');
        } catch {
            setChatError('Could not send message right now.');
        }
    };

    const handleDraftKeyDown = (event) => {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            handleSendMessage();
        }
    };

    return (
        <div className='chat_ui'>
            <div className='chat_navbar'>
                <div className='chat_search'>
                    <div>
                        <img src={"./png/search.png"} alt="" />
                        <input
                            type='text'
                            placeholder='Search messages or users'
                            value={searchTerm}
                            onChange={(event) => setSearchTerm(event.target.value)}
                        />
                        <button type='button' aria-label='search messages'>
                            <img src={"./png/add.png"} alt="" />
                        </button>
                    </div>
                </div>

                <div className='chat_users'>
                    <div className='chat_userDisplay'>
                        <div>
                            <img src={"./png/user.png"} alt="" />
                        </div>
                        <div className='chat_userSep'> </div>
                        <div className='chat_userInf'>
                            <p> Global Study Room </p>
                            <span>{lastMessage?.text || 'No messages yet. Start the conversation.'}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className='chat_bar'>
                <div className='chat_chatArena'>
                    {isLoadingMessages && <p className='chat_status'>Loading messages...</p>}
                    {!isLoadingMessages && filteredMessages.length === 0 && (
                        <p className='chat_status'>No matching messages found.</p>
                    )}

                    {filteredMessages.map((message) => (
                        <div
                            key={message.id}
                            className={`chat_TextBox ${message.uid === currentUserId ? 'Self' : ''}`.trim()}
                        >
                            {message.uid !== currentUserId && (
                                <img
                                    src={message.avatar || "./png/user.png"}
                                    className={message.avatar ? 'forceNoInvert' : ''}
                                    alt=''
                                />
                            )}

                            <div className='chat_text'>
                                <strong>{message.username || 'Anonymous'}</strong>
                                <p>{message.text}</p>
                                <span>{formatMessageTime(message.createdAt)}</span>
                            </div>
                        </div>
                    ))}
                </div>

                <div className='chat_chatBar'>
                    <button type='button'>
                        <img src={"./png/image.png"} alt="" />
                    </button>
                    <input
                        type='text'
                        placeholder='Write a message'
                        value={draftMessage}
                        onChange={(event) => setDraftMessage(event.target.value)}
                        onKeyDown={handleDraftKeyDown}
                    />
                    <button type='button'>
                        <img src={"./png/happy.png"} alt="" />
                    </button>
                    <button type='button' onClick={handleSendMessage} disabled={!draftMessage.trim()}>
                        <img src={"./png/send-message.png"} alt="" />
                    </button>
                </div>

                {chatError && <p className='chat_error'>{chatError}</p>}
            </div>
        </div>
    );
}