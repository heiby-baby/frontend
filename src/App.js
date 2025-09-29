import React, { useState } from 'react';

function App() {
    const [text, setText] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        try {
            const response = await fetch('http://localhost:5000/api/save', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ data: text })
            });
            
            if (response.ok) {
                alert('Данные сохранены!');
                setText('');
            } else {
                alert('Ошибка при отправке');
            }
        } catch (error) {
            alert('Ошибка соединения с сервером');
        }
    };

    return (
        <div>
            <h1>Frontend v1.0</h1>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Введите текст"
                />
                <button type="submit">Отправить</button>
            </form>
        </div>
    );
}

export default App;