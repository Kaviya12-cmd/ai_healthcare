const { createClient } = require('@supabase/supabase-js');

class SupabaseService {
    constructor() {
        const url = process.env.SUPABASE_URL;
        const key = process.env.SUPABASE_KEY;

        this.isConfigured = url && key && url.includes('supabase.co');

        if (this.isConfigured) {
            try {
                this.supabase = createClient(url, key);
                console.log('✅ Supabase Service initialized for Chat History Sync');
            } catch (err) {
                console.error('⚠️ Supabase Init Error:', err.message);
                this.isConfigured = false;
            }
        }
    }

    /**
     * @desc Sync chat history with Supabase
     * @param {string} userId
     * @param {Array} messages
     */
    async syncHistory(userId, messages) {
        if (!this.isConfigured) return;

        try {
            // We use upsert to keep only one record per user with their full history
            // Table name: chat_history
            const { error } = await this.supabase
                .from('chat_history')
                .upsert({
                    user_id: userId,
                    messages: messages,
                    updated_at: new Date()
                }, { onConflict: 'user_id' });

            if (error) {
                // If table doesn't exist, we'll see an error here
                console.warn('Supabase Sync Warning (Check if table "chat_history" exists):', error.message);
            }
        } catch (err) {
            console.error('Supabase Service Error during sync:', err.message);
        }
    }

    /**
     * @desc Recover history from Supabase
     * @param {string} userId
     */
    async recoverHistory(userId) {
        if (!this.isConfigured) return null;

        try {
            const { data, error } = await this.supabase
                .from('chat_history')
                .select('messages')
                .eq('user_id', userId)
                .single();

            if (error) {
                if (error.code !== 'PGRST116') { // PGRST116 is "no rows found"
                    console.error('Supabase Recovery Error:', error.message);
                }
                return null;
            }

            return data ? data.messages : null;
        } catch (err) {
            console.error('Supabase Service Error during recovery:', err.message);
            return null;
        }
    }
}

module.exports = new SupabaseService();
