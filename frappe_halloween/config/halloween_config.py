"""
Frappe Halloween Theme Configuration
Handles theme installation, setup, and configuration
"""

import frappe
from frappe import _

def after_install():
    """Called after the app is installed"""
    print("🎃 Setting up Halloween Theme...")
    
    # Create Halloween theme settings
    setup_halloween_theme()
    
    # Add Halloween system notifications
    add_halloween_notifications()
    
    print("👻 Halloween Theme installed successfully!")

def before_uninstall():
    """Called before the app is uninstalled"""
    print("🎃 Removing Halloween Theme...")
    
    # Clean up Halloween theme settings
    cleanup_halloween_theme()
    
    print("👻 Halloween Theme removed successfully!")

def setup_halloween_theme():
    """Setup Halloween theme configuration"""
    
    # Check if Halloween Theme settings doctype exists, if not create it
    if not frappe.db.exists("DocType", "Halloween Theme Settings"):
        create_halloween_theme_settings_doctype()
    
    # Create default Halloween theme settings
    if not frappe.db.exists("Halloween Theme Settings", "Halloween Theme Settings"):
        halloween_settings = frappe.new_doc("Halloween Theme Settings")
        halloween_settings.name = "Halloween Theme Settings"
        halloween_settings.theme_enabled = 1
        halloween_settings.animations_enabled = 1
        halloween_settings.sound_effects_enabled = 0  # Disabled by default
        halloween_settings.particle_effects_enabled = 1
        halloween_settings.decoration_density = "Medium"
        halloween_settings.save(ignore_permissions=True)
        frappe.db.commit()

def create_halloween_theme_settings_doctype():
    """Create Halloween Theme Settings doctype programmatically"""
    
    doctype_doc = frappe.new_doc("DocType")
    doctype_doc.name = "Halloween Theme Settings"
    doctype_doc.module = "Frappe Halloween"
    doctype_doc.is_single = 1
    doctype_doc.track_changes = 0
    
    # Add fields
    fields = [
        {
            "fieldname": "theme_enabled",
            "label": "Enable Halloween Theme",
            "fieldtype": "Check",
            "default": "1"
        },
        {
            "fieldname": "animations_enabled",
            "label": "Enable Animations",
            "fieldtype": "Check",
            "default": "1"
        },
        {
            "fieldname": "sound_effects_enabled",
            "label": "Enable Sound Effects",
            "fieldtype": "Check",
            "default": "0"
        },
        {
            "fieldname": "particle_effects_enabled",
            "label": "Enable Particle Effects",
            "fieldtype": "Check",
            "default": "1"
        },
        {
            "fieldname": "decoration_density",
            "label": "Decoration Density",
            "fieldtype": "Select",
            "options": "Light\nMedium\nHeavy",
            "default": "Medium"
        }
    ]
    
    for field in fields:
        doctype_doc.append("fields", field)
    
    doctype_doc.save(ignore_permissions=True)
    frappe.db.commit()

def cleanup_halloween_theme():
    """Clean up Halloween theme configuration"""
    
    # Remove Halloween theme settings
    if frappe.db.exists("Halloween Theme Settings", "Halloween Theme Settings"):
        frappe.delete_doc("Halloween Theme Settings", "Halloween Theme Settings", ignore_permissions=True)
    
    # Remove Halloween Theme Settings doctype
    if frappe.db.exists("DocType", "Halloween Theme Settings"):
        frappe.delete_doc("DocType", "Halloween Theme Settings", ignore_permissions=True)
    
    frappe.db.commit()

def add_halloween_notifications():
    """Add Halloween-themed system notifications"""
    
    try:
        # Add a welcome notification for Halloween theme
        frappe.publish_realtime(
            event="msgprint",
            message={
                "message": """
                    <div style='text-align: center; font-size: 16px;'>
                        <h3>🎃 Welcome to Halloween Mode! 👻</h3>
                        <p>Your site has been transformed with spooky Halloween theming!</p>
                        <p>Features include:</p>
                        <ul style='list-style: none; padding: 0;'>
                            <li>🌙 Dark Halloween theme</li>
                            <li>✨ Animated decorations</li>
                            <li>🎭 Interactive effects</li>
                            <li>🦇 Floating particles</li>
                        </ul>
                        <p><small>Happy Halloween from the MISL Team! 🧡</small></p>
                        <p><em>⚡ New: Spooky lightning effects added! ⚡</em></p>
                    </div>
                """,
                "title": "Halloween Theme Activated",
                "indicator": "orange"
            }
        )
    except Exception as e:
        print(f"Could not send Halloween notification: {e}")

@frappe.whitelist()
def get_theme_status():
    """Get current Halloween theme status"""
    
    if frappe.db.exists("Halloween Theme Settings", "Halloween Theme Settings"):
        settings = frappe.get_doc("Halloween Theme Settings", "Halloween Theme Settings")
        return {
            "theme_enabled": settings.theme_enabled,
            "animations_enabled": settings.animations_enabled,
            "sound_effects_enabled": settings.sound_effects_enabled,
            "particle_effects_enabled": settings.particle_effects_enabled,
            "decoration_density": settings.decoration_density
        }
    
    return {
        "theme_enabled": 1,
        "animations_enabled": 1,
        "sound_effects_enabled": 0,
        "particle_effects_enabled": 1,
        "decoration_density": "Medium"
    }

@frappe.whitelist()
def update_theme_settings(**kwargs):
    """Update Halloween theme settings"""
    
    if not frappe.db.exists("Halloween Theme Settings", "Halloween Theme Settings"):
        setup_halloween_theme()
    
    settings = frappe.get_doc("Halloween Theme Settings", "Halloween Theme Settings")
    
    for key, value in kwargs.items():
        if hasattr(settings, key):
            setattr(settings, key, value)
    
    settings.save(ignore_permissions=True)
    frappe.db.commit()
    
    return {"status": "success", "message": "Halloween theme settings updated!"}