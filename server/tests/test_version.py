"""The version /api/health reports; no database needed."""

from app.main import app_version


def test_app_version_reports_the_release_and_shortens_a_commit():
    assert app_version("1.2.0", "1.1.0") == "1.2.0"
    assert app_version("1.1.0+abc1234", "1.1.0") == "1.1.0+abc1234"
    assert app_version("f1c5b4e0123456789abcdef0123456789abcdef0", "1.1.0") == "f1c5b4e"
    assert app_version(None, "1.1.0") == "1.1.0"
    assert app_version("  ", "1.1.0") == "1.1.0"
