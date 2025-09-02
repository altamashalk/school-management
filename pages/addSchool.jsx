import { useForm } from 'react-hook-form';
import { useState } from 'react';

export default function AddSchool() {
  const { register, handleSubmit } = useForm();
  const [message, setMessage] = useState('');

  const onSubmit = async (data) => {
    try {
      let imageBase64 = '';
      if (data.image && data.image[0]) {
        imageBase64 = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.readAsDataURL(data.image[0]);
          reader.onload = () => resolve(reader.result.split(',')[1]);
          reader.onerror = err => reject(err);
        });
      }

      const payload = { ...data, image: imageBase64 };

      const res = await fetch('/api/addSchool', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!res.ok) throw new Error('Server error');

      const result = await res.json();
      setMessage(result.message);
    } catch (err) {
      console.error(err);
      setMessage('Error submitting form');
    }
  };

  return (
    <div className="container">
      <h1>Add New School</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="form">
        <input {...register('name')} placeholder="Name" required />
        <input {...register('address')} placeholder="Address" required />
        <input {...register('city')} placeholder="City" required />
        <input {...register('state')} placeholder="State" required />
        <input {...register('contact')} placeholder="Contact" required />
        <input {...register('email_id')} placeholder="Email" required />
        <input type="file" {...register('image')} required />
        <button type="submit">Add School</button>
        {message && <div className="message">{message}</div>}
      </form>
    </div>
  );
}
