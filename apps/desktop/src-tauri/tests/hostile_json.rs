//! The scan parses JSON found in folders it does not control. Tauri turns on
//! `serde_json/raw_value`, and with it versions before 1.0.157 let a file of a
//! few KiB bypass the nesting limit and overflow the stack, which aborts the
//! process (RUSTSEC-2026-0650). This lives in the desktop crate because only
//! its build has that feature.
use std::path::Path;

fn nested(layers: usize) -> String {
    let mut nested = "1".to_string();
    for _ in 0..layers {
        let text = format!("{}{nested}{}", "[".repeat(120), "]".repeat(120))
            .replace('\\', "\\u005c")
            .replace('"', "\\u0022");
        nested = format!(r#"{{"$serde_json::private::RawValue":"{text}"}}"#);
    }
    nested
}

#[test]
fn nested_raw_values_in_a_scanned_file_do_not_abort_the_process() {
    let text = nested(160);
    assert!(text.len() < inodune_core::credentials::TEXT_LIMIT);
    // Worker threads have the smallest stack the scan runs on.
    let sensitive = std::thread::spawn(move || {
        inodune_core::scan::credential_bytes(Path::new("project/data.json"), text.as_bytes())
    })
    .join()
    .unwrap();
    assert!(!sensitive);
}
