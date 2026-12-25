import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

export async function getSession() {

    const { data, error } = await supabase.auth.getSession();

    if (error) {
        console.error("Error checking session:", error);
        return null;
    }

    return data.session;

}

export async function login(email, password) {

    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
    });

    if (error) {
        console.error("Login failed:", error);
        return false;
    }

    return true;

}

export async function uploadEntry(entry) {

    const { data, error } = await supabase
        .from("entries")
        .insert({
            category: entry.category,
            title: entry.title || null,
            type: entry.type || null,
            people: entry.people || null,
            location: entry.location || null,
            start_location: entry.startLocation || null,
            end_location: entry.endLocation || null,
            date: entry.date,
            start_time: entry.startTime || null,
            end_time: entry.endTime || null,
            notes: entry.notes || null
        });

    if (error) {
        console.error("Error uploading entry:", error);
        return false;
    }

    return true;
}

export async function modifyEntry(entryId, updatedEntry) {

    const { error } = await supabase
        .from("entries")
        .update({
            category: updatedEntry.category,
            title: updatedEntry.title || null,
            type: updatedEntry.type || null,
            people: updatedEntry.people || null,
            location: updatedEntry.location || null,
            start_location: updatedEntry.startLocation || null,
            end_location: updatedEntry.endLocation || null,
            date: updatedEntry.date,
            start_time: updatedEntry.startTime || null,
            end_time: updatedEntry.endTime || null,
            notes: updatedEntry.notes || null
        })
        .eq("id", entryId);

    if (error) {
        console.error("Error modifying entry:", error);
        return false;
    }

    return true;

}

export async function deleteEntry(entryId) {

    const { error } = await supabase
        .from("entries")
        .delete()
        .eq("id", entryId);

    if (error) {
        console.error("Error deleting entry:", error);
        return false;
    }

    return true;

}

export async function fetchEntries() {

    const { data, error } = await supabase
        .from("entries")
        .select("*")
        .order("date", { ascending: false })
        .order("start_time", { ascending: false });

    if (error) {
        console.error("Error fetching entries:", error);
        return [];
    }

    return data.map(entry => ({
        id: entry.id,
        category: entry.category,
        title: entry.title,
        type: entry.type,
        people: entry.people,
        location: entry.location,
        startLocation: entry.start_location,
        endLocation: entry.end_location,
        date: entry.date,
        startTime: entry.start_time,
        endTime: entry.end_time,
        notes: entry.notes
    }));

}

const supabaseUrl = "https://gekfssoblejepsjnbsra.supabase.co";
const supabaseKey = "sb_publishable_P3UuDFQ-VDIkq2u5yPejJg_j2PwRehK";

const supabase = createClient(supabaseUrl, supabaseKey);