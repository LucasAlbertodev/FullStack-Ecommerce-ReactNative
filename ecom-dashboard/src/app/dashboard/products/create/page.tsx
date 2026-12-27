'use client';
import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { createProduct } from './create.actions';

export default function CreateProductPage() {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');

  const searchParams = useSearchParams();
  const errorMessage = searchParams.get('errorMessage');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    const wasSuccesfull = await createProduct(name,description,Number(price));
    
    if(!wasSuccesfull){
      errorMessage;
      return;
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow">
        <h1 className="mb-6 text-2xl font-bold text-gray-900">Add Product</h1>

        <form
          onSubmit={handleLogin}
          className="space-y-4"
        >
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-500">
              Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded-md border border-gray-300 p-2 focus:border-blue-500 focus:ring-2 text-gray-800 bg-slate-100 focus:ring-blue-500"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-500">
              Description
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="mt-1 w-full rounded-md border border-gray-300 p-2 focus:border-blue-500 focus:ring-2 text-gray-800 bg-slate-100 focus:ring-blue-500"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-500">
              Price
            </label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="mt-1 w-full rounded-md border border-gray-300 p-2 focus:border-blue-500 focus:ring-2 text-gray-800 bg-slate-100 focus:ring-blue-500"
              required
            />
          </div>
          {errorMessage && (
            <p className="text-sm text-red-500">{errorMessage}</p>
          )}

          <button
            //disabled={isPosting}
            type="submit"
            className="mb-4 w-full rounded-md bg-gray-800 py-2 text-white hover:bg-gray-900 disabled:bg-gray-400"
          >
            Save Product
          </button>
        </form>
      </div>
    </div>
  );
}
