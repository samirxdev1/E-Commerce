// services/firebaseAuthService.js
const axios = require("axios");
const API_KEY = process.env.FIREBASE_API_KEY;
const BASE = "https://identitytoolkit.googleapis.com/v1";

exports.signUp = (email, password) =>
  axios.post(`${BASE}/accounts:signUp?key=${API_KEY}`, {
    email, password, returnSecureToken: true,
  });

exports.signIn = (email, password) =>
  axios.post(`${BASE}/accounts:signInWithPassword?key=${API_KEY}`, {
    email, password, returnSecureToken: true,
  });

exports.refreshToken = (refreshToken) =>
  axios.post(`https://securetoken.googleapis.com/v1/token?key=${API_KEY}`, {
    grant_type: "refresh_token", refresh_token: refreshToken,
  });

exports.sendPasswordReset = (email) =>
  axios.post(`${BASE}/accounts:sendOobCode?key=${API_KEY}`, {
    requestType: "PASSWORD_RESET", email,
  });

exports.changePassword = (idToken, password) =>
  axios.post(`${BASE}/accounts:update?key=${API_KEY}`, {
    idToken, password, returnSecureToken: true,
  });