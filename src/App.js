import React, { useState } from 'react';

function App() {
    const [text, setText] = useState('');
    const [fileContent, setFileContent] = useState('');

    const API_BASE_URL = '/api';

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        try {
            const response = await fetch(`${API_BASE_URL}/save`, {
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

    const loadData = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/load`);
            const data = await response.json();
            setFileContent(data.content || 'Файл пуст');
        } catch (error) {
            setFileContent('Ошибка загрузки данных');
        }
    };

    return (
        <div>
            <h1>Frontend v2.0 test_ansible (another_changed)</h1>
            
            <div>
                <h2>Отправка данных</h2>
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

            <div>
                <h2>Загрузка данных</h2>
                <button onClick={loadData}>Загрузить данные</button>
                <textarea 
                    value={fileContent} 
                    readOnly 
                    placeholder="Здесь появится содержимое файла"
                />
            </div>
        </div>
    );
}

export default App;
