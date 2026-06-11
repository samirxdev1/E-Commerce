const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_ANON_KEY
);
supabase.auth.getSession()
    .then(() => {
        console.log('✓ Supabase connection established successfully');
    })
    .catch((err) => {
        console.error('✗ Supabase connection failed:', err.message);
    });

module.exports = supabase;