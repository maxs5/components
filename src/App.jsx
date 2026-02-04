import { useState } from 'react';
import styles from './app.module.css';

export default function App() {
  const [value, setValue] = useState('');
  const [list, setList] = useState([]);
  const [error, setError] = useState('');

  const handleInputClick = () => {
    const userInput = prompt('Введите значение:');
    if (userInput === null) return;

    if (userInput.length < 3) {
      setError('Введенное значение должно содержать минимум 3 символа');
    } else {
      setValue(userInput);
      setError('');
    }
  };

  const handleAddClick = () => {
    if (value.length < 3) return;
    setList(prev => [...prev, { id: Date.now(), value }]);
    setValue('');
    setError('');
  };

  const isValueValid = value.length >= 3;

  return (
    <div className={styles.app}>
      <h1 className={styles['page-heading']}>Ввод значения</h1>
      <p className={styles['no-margin-text']}>
        Текущее значение <code>value</code>: "<output className={styles['current-value']}>{value}</output>"
      </p>
      {error && <div className={styles.error}>{error}</div>}
      <div className={styles['buttons-container']}>
        <button className={styles.button} onClick={handleInputClick}>
          Ввести новое
        </button>
        <button
          className={styles.button}
          disabled={!isValueValid}
          onClick={handleAddClick}
        >
          Добавить в список
        </button>
      </div>
      <div className={styles['list-container']}>
        <h2 className={styles['list-heading']}>Список:</h2>
        {list.length === 0 ? (
          <p className={styles['no-margin-text']}>Нет добавленных элементов</p>
        ) : (
          <ul className={styles.list}>
            {list.map(item => (
              <li key={item.id} className={styles['list-item']}>
                {item.value}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}