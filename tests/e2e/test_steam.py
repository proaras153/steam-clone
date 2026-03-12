import pytest
from playwright.sync_api import Page, expect


BASE = "http://localhost:5173"


# ─── Homepage ────────────────────────────────────────────────────────────────

def test_homepage_loads(page: Page):
    page.goto(BASE)
    page.wait_for_load_state("networkidle")
    expect(page).to_have_title(pytest.approx, check_after_timeout=False) if False else None
    assert len(page.title()) > 0, "Page title is empty"
    # Navbar STEAM logo text
    expect(page.locator("text=STEAM").first).to_be_visible()


def test_homepage_hero_slider_visible(page: Page):
    page.goto(BASE)
    page.wait_for_load_state("networkidle")
    # Hero slider should display a game title (h2 inside hero area)
    hero_title = page.locator("h2").first
    expect(hero_title).to_be_visible()


def test_homepage_store_link(page: Page):
    page.goto(BASE)
    page.wait_for_load_state("networkidle")
    # Click the MAĞAZA nav link
    page.locator("a", has_text="MAĞAZA").first.click()
    page.wait_for_url("**/store**")
    expect(page).to_have_url(f"{BASE}/store")


# ─── Store page ──────────────────────────────────────────────────────────────

def test_store_page_loads(page: Page):
    page.goto(f"{BASE}/store")
    page.wait_for_load_state("networkidle")
    expect(page.locator("h1", has_text="Mağaza")).to_be_visible()


def test_store_game_cards_present(page: Page):
    page.goto(f"{BASE}/store")
    page.wait_for_load_state("networkidle")
    # At least 5 game cards should be rendered
    cards = page.locator("a[href^='/game/']")
    assert cards.count() >= 5, f"Expected ≥5 game cards, got {cards.count()}"


def test_store_search(page: Page):
    page.goto(f"{BASE}/store")
    page.wait_for_load_state("networkidle")
    page.locator("input[placeholder='Oyun ara...']").first.fill("Cyberpunk")
    page.wait_for_timeout(400)
    cards = page.locator("a[href^='/game/']")
    assert cards.count() >= 1, "Search for 'Cyberpunk' returned no results"
    expect(page.locator("text=Cyberpunk 2077").first).to_be_visible()


def test_store_genre_filter(page: Page):
    page.goto(f"{BASE}/store")
    page.wait_for_load_state("networkidle")
    initial_count = page.locator("a[href^='/game/']").count()
    # Click "FPS" genre filter
    page.locator("button", has_text="FPS").first.click()
    page.wait_for_timeout(300)
    filtered_count = page.locator("a[href^='/game/']").count()
    assert filtered_count < initial_count, "FPS filter did not reduce results"


# ─── Game detail page ─────────────────────────────────────────────────────────

def test_game_detail_page_loads(page: Page):
    page.goto(f"{BASE}/game/1")
    page.wait_for_load_state("networkidle")
    expect(page.locator("h1", has_text="Cyberpunk 2077")).to_be_visible()


def test_game_detail_has_price(page: Page):
    page.goto(f"{BASE}/game/1")
    page.wait_for_load_state("networkidle")
    # Price block with ₺ symbol
    expect(page.locator("text=₺").first).to_be_visible()


def test_game_detail_add_to_library_redirects_to_auth(page: Page):
    page.goto(f"{BASE}/game/1")
    page.wait_for_load_state("networkidle")
    # Not logged in → clicking add button should navigate to /auth
    add_btn = page.locator("button", has_text="Giriş Yaparak Ekle")
    expect(add_btn).to_be_visible()
    add_btn.click()
    page.wait_for_url("**/auth**")
    expect(page).to_have_url(f"{BASE}/auth")


def test_game_detail_breadcrumb_back_to_store(page: Page):
    page.goto(f"{BASE}/game/1")
    page.wait_for_load_state("networkidle")
    page.locator("a", has_text="← Mağaza").click()
    page.wait_for_url("**/store**")
    expect(page).to_have_url(f"{BASE}/store")


# ─── Auth page ────────────────────────────────────────────────────────────────

def test_auth_page_loads(page: Page):
    page.goto(f"{BASE}/auth")
    page.wait_for_load_state("networkidle")
    expect(page.locator("text=Giriş Yap").first).to_be_visible()
    expect(page.locator("text=Üye Ol").first).to_be_visible()


def test_auth_register_tab_switch(page: Page):
    page.goto(f"{BASE}/auth")
    page.wait_for_load_state("networkidle")
    page.locator("button", has_text="Üye Ol").first.click()
    expect(page.locator("input[placeholder='kullanici_adi']")).to_be_visible()


def test_auth_login_validation(page: Page):
    page.goto(f"{BASE}/auth")
    page.wait_for_load_state("networkidle")
    # Submit empty form
    page.locator("button[type='submit']").click()
    expect(page.locator("text=E-posta gerekli").first).to_be_visible()


def test_auth_register_and_login_flow(page: Page):
    import time
    unique = str(int(time.time()))
    email = f"testuser{unique}@example.com"
    username = f"user{unique}"
    password = "password123"

    # Register
    page.goto(f"{BASE}/auth?tab=register")
    page.wait_for_load_state("networkidle")
    page.locator("input[placeholder='kullanici_adi']").fill(username)
    page.locator("input[placeholder='ornek@email.com']").fill(email)
    page.locator("input[placeholder='En az 6 karakter']").fill(password)
    page.locator("input[placeholder='••••••••']").fill(password)
    page.locator("button[type='submit']").click()
    # Should redirect to homepage
    page.wait_for_url(f"{BASE}/", timeout=5000)
    expect(page).to_have_url(f"{BASE}/")

    # Logout via navbar dropdown
    page.locator(f"text={username}").first.click()
    page.locator("button", has_text="Çıkış Yap").click()
    page.wait_for_url(f"{BASE}/")

    # Login again
    page.goto(f"{BASE}/auth")
    page.wait_for_load_state("networkidle")
    page.locator("input[placeholder='ornek@email.com']").fill(email)
    page.locator("input[placeholder='••••••••']").fill(password)
    page.locator("button[type='submit']").click()
    page.wait_for_url(f"{BASE}/", timeout=5000)
    expect(page.locator(f"text={username}").first).to_be_visible()


# ─── Protected route ─────────────────────────────────────────────────────────

def test_profile_page_redirects_when_not_logged_in(page: Page):
    page.goto(f"{BASE}/profile")
    page.wait_for_load_state("networkidle")
    # Should be redirected to /auth
    expect(page).to_have_url(f"{BASE}/auth")


# ─── Add to library ───────────────────────────────────────────────────────────

def test_add_to_library_after_login(page: Page):
    import time
    unique = str(int(time.time()))
    email = f"libtest{unique}@example.com"
    username = f"libuser{unique}"
    password = "pass1234"

    # Register
    page.goto(f"{BASE}/auth?tab=register")
    page.wait_for_load_state("networkidle")
    page.locator("input[placeholder='kullanici_adi']").fill(username)
    page.locator("input[placeholder='ornek@email.com']").fill(email)
    page.locator("input[placeholder='En az 6 karakter']").fill(password)
    page.locator("input[placeholder='••••••••']").fill(password)
    page.locator("button[type='submit']").click()
    page.wait_for_url(f"{BASE}/", timeout=5000)

    # Go to game detail
    page.goto(f"{BASE}/game/4")
    page.wait_for_load_state("networkidle")
    add_btn = page.locator("button", has_text="Kütüphaneye Ekle")
    expect(add_btn).to_be_visible()
    add_btn.click()
    page.wait_for_timeout(500)

    # Button should change to "Kütüphanenizde"
    expect(page.locator("text=Kütüphanenizde").first).to_be_visible()

    # Go to profile > library tab
    page.goto(f"{BASE}/profile")
    page.wait_for_load_state("networkidle")
    expect(page.locator("text=The Witcher 3: Wild Hunt").first).to_be_visible()


# ─── 404 page ────────────────────────────────────────────────────────────────

def test_404_page(page: Page):
    page.goto(f"{BASE}/this-does-not-exist")
    page.wait_for_load_state("networkidle")
    expect(page.locator("text=Sayfa bulunamadı").first).to_be_visible()
