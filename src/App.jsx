import './App.css';
import { useState } from 'react';

const initialFormData = {
  eposta: '',
  yas: '',
  hakkimda: '',
};

function App() {
  const [formData, setFormData] = useState(initialFormData);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log(formData);
    handleClear();
  };

  const handleClear = () => {
    setFormData(initialFormData);
  };

  return (
    <main>
      <form onSubmit={handleSubmit}>
        <h1>Kayıt ol</h1>

        <label>
          <span className="label-span">Email</span>
          <input
            name="eposta"
            type="email"
            onChange={handleChange}
            value={formData.eposta}
          />
        </label>

        <label htmlFor="age">Yaş</label>
        <input
          name="yas"
          id="age"
          type="number"
          onChange={handleChange}
          value={formData.yas}
        />

        <label htmlFor="comment">Bilgileriniz</label>
        <textarea
          placeholder="Hakknızda birkaç cümle yazın..."
          name="hakkimda"
          onChange={handleChange}
          id="comment"
          value={formData.hakkimda}
        ></textarea>

        <button type="submit">Kayıt Ol</button>
        <button type="button" onClick={handleClear}>
          Temizle
        </button>
      </form>
    </main>
  );
}

export default App;
