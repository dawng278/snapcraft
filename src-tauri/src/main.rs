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

#[tauri::command]
fn save_temp_png(data_url: String) -> Result<String, String> {
    // Expect data URL like: data:image/png;base64,<base64>
    let parts: Vec<&str> = data_url.splitn(2, ",").collect();
    if parts.len() != 2 {
        return Err("invalid data url".into());
    }
    let b64 = parts[1];
    let bytes = match base64::decode(b64) {
        Ok(b) => b,
        Err(e) => return Err(format!("base64 decode error: {}", e)),
    };

    let mut path = std::env::temp_dir();
    path.push(format!("snapcraft_capture_{}.png", uuid::Uuid::new_v4()));

    match std::fs::write(&path, &bytes) {
        Ok(_) => Ok(path.to_string_lossy().to_string()),
        Err(e) => Err(format!("write error: {}", e)),
    }
}

fn main() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![greet, capture_region, save_temp_png])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
