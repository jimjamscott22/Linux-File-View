// Prevents additional console window on Windows in release, DO NOT REMOVE!!
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]
#![allow(dead_code)]

mod commands;
mod error;
mod model;
mod open;
mod ops;
mod path;
mod read;
mod size;
mod util;
mod watch;

fn main() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![
            commands::resolve_dir,
            commands::list_dir,
            commands::entry_info,
            commands::home_dir,
            commands::parent_dir,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
