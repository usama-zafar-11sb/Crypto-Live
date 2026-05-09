// src/features/crypto/cryptoSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// Fetch market data for top coins
export const fetchMarketData = createAsyncThunk(
  'crypto/fetchMarketData',
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get(
        'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&page=1&sparkline=true&price_change_percentage=24h'
      );
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Failed to fetch market data');
    }
  }
);

// Fetch historical price for a specific coin
export const fetchCryptoHistory = createAsyncThunk(
  'crypto/fetchCryptoHistory',
  async ({ coinId, days = 7 }, { rejectWithValue }) => {
    try {
      const res = await axios.get(
        `https://api.coingecko.com/api/v3/coins/${coinId}/market_chart?vs_currency=usd&days=${days}`
      );
      return res.data.prices;
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Failed to fetch history');
    }
  }
);

const cryptoSlice = createSlice({
  name: 'crypto',
  initialState: {
    selectedCoin: 'bitcoin',
    coins: [],
    history: [],
    status: 'idle',
    historyStatus: 'idle',
    error: null,
    lastUpdated: null,
  },
  reducers: {
    setSelectedCoin: (state, action) => {
      state.selectedCoin = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMarketData.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchMarketData.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.coins = action.payload;
        state.lastUpdated = new Date().toISOString();
      })
      .addCase(fetchMarketData.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || action.error.message;
      })
      .addCase(fetchCryptoHistory.pending, (state) => {
        state.historyStatus = 'loading';
      })
      .addCase(fetchCryptoHistory.fulfilled, (state, action) => {
        state.historyStatus = 'succeeded';
        state.history = action.payload;
      })
      .addCase(fetchCryptoHistory.rejected, (state) => {
        state.historyStatus = 'failed';
      });
  },
});

export const { setSelectedCoin } = cryptoSlice.actions;
export default cryptoSlice.reducer;
