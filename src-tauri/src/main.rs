#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use tauri::Manager;

#[tauri::command]
fn greet(name: &str) -> String {
    format!("Hello, {}! from Tauri", name)
}

#[tauri::command]
fn capture_region() -> String {
    // Return a tiny 1x1 PNG as a data URL (base64) as a stub for real capture
    let data_url = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR4nGMAAQAABQABDQottAAAAABJRU5ErkJggg==";
    data_url.to_string()
}

fn main() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![greet, capture_region])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
