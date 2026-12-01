"""Extensible game registry for Blockwood Game Center."""

from __future__ import annotations

from backend.models.game import GameCatalogResponse, GameDefinition


class GameRegistry:
    """Registry holding all games available or planned in the Game Center."""

    def __init__(self) -> None:
        self._games: list[GameDefinition] = []
        self._by_id: dict[str, GameDefinition] = {}

    def register(self, game: GameDefinition) -> None:
        if game.id in self._by_id:
            raise ValueError(f"Duplicate game id: {game.id}")
        self._games.append(game)
        self._by_id[game.id] = game

    def list_games(self) -> GameCatalogResponse:
        playable = sum(1 for g in self._games if g.status == "playable")
        return GameCatalogResponse(
            games=list(self._games),
            total=len(self._games),
            playable_count=playable,
        )

    def get_game(self, game_id: str) -> GameDefinition | None:
        return self._by_id.get(game_id)


def build_default_registry() -> GameRegistry:
    registry = GameRegistry()
    default_games = [
        GameDefinition(
            id="blockwood",
            name="Blockwood — Build & Explore",
            tagline="Shape colorful voxel worlds, craft cozy homes, and wander peaceful biomes.",
            description=(
                "An original 3D voxel sandbox adventure! Explore rolling hills, forests, deserts, "
                "and snowy peaks, build castles or gardens in Creative Mode, or gather and craft "
                "in Adventure Mode."
            ),
            category="Sandbox & Building",
            status="playable",
            route="/games/blockwood",
            featured=True,
            accent_color="#2ea44f",
            badge_text="Play Now",
            illustration_key="blockwood",
        ),
        GameDefinition(
            id="velocity-rush",
            name="Velocity Rush 3D",
            tagline="Choose Your Ride. Explore the World. Win the Race!",
            description=(
                "Drive original sports cars through beautiful environments and compete against AI racers."
            ),
            category="Racing",
            status="playable",
            route="/games/velocity-rush",
            featured=False,
            accent_color="#0ea5e9",
            badge_text="Play Now",
            illustration_key="velocity-rush",
        ),
        GameDefinition(
            id="puzzle-workshop",
            name="Puzzle Workshop",
            tagline="Snap wooden gears, bridges, and contraptions into motion.",
            description=(
                "Solve hands-on spatial and mechanical puzzles using colorful blocks, springs, "
                "and pathways inside a cheerful inventor's workshop."
            ),
            category="Puzzle & Logic",
            status="playable",
            route="/games/puzzle-workshop",
            accent_color="#f59e0b",
            badge_text="Play Now",
            illustration_key="puzzle-workshop",
        ),
        GameDefinition(
            id="sky-rally",
            name="Sky Rally — Racing Adventure",
            tagline="Soar through floating cloud tracks in custom gliders and karts.",
            description=(
                "Race across rainbow bridges, windmill valleys, and sunny canyon loops in a friendly, "
                "fast-paced sky-island racing adventure."
            ),
            category="Racing & Arcade",
            status="playable",
            route="/games/sky-rally",
            accent_color="#0ea5e9",
            badge_text="Play Now",
            illustration_key="sky-rally",
        ),
        GameDefinition(
            id="logic-lab",
            name="Logic Lab — Brain Games",
            tagline="Playful pattern challenges, mazes, and coding tiles.",
            description=(
                "Train your problem-solving superpowers with interactive logic circuits, robot "
                "pathways, and colorful pattern riddles."
            ),
            category="Brain & Coding",
            status="playable",
            route="/games/logic-lab",
            accent_color="#ec4899",
            badge_text="Play Now",
            illustration_key="logic-lab",
        ),
        GameDefinition(
            id="island-adventure",
            name="Island Adventure",
            tagline="Sail between sunny coves, lighthouses, and hidden treehouses.",
            description=(
                "Chart cozy tropical islands, collect seashells, build a driftwood raft, and "
                "uncover friendly map riddles along the shore."
            ),
            category="Adventure",
            status="playable",
            route="/games/island-adventure",
            accent_color="#14b8a6",
            badge_text="Play Now",
            illustration_key="island-adventure",
        ),
        GameDefinition(
            id="mini-sports-arena",
            name="Mini Sports Arena",
            tagline="Cheerful tabletop soccer, target archery, and obstacle dashes.",
            description=(
                "Pick up quick-play mini sports challenges with bouncy physics, practice targets, "
                "and playful backyard trophies."
            ),
            category="Sports & Action",
            status="playable",
            route="/games/mini-sports-arena",
            accent_color="#ef4444",
            badge_text="Play Now",
            illustration_key="mini-sports-arena",
        ),
        GameDefinition(
            id="palace-runner",
            name="Palace Runner",
            tagline="Dash, climb, and duel through 50 moonlit palace levels.",
            description=(
                "A classic side-view palace adventure across 50 levels: run, jump, hang, and climb "
                "through gates, duel palace guards with your sword, and escape before time runs out."
            ),
            category="Action & Adventure",
            status="playable",
            route="/games/palace-runner",
            accent_color="#c2410c",
            badge_text="Play Now",
            illustration_key="palace-runner",
        ),
        GameDefinition(
            id="neon-bay",
            name="Neon Bay",
            tagline="Open-world night city — walk, drive, and chase the hype.",
            description=(
                "Explore a glowing 3D city on foot or behind the wheel. Enter cars, tear through neon "
                "streets, clear escalating missions, and watch the whole bay light up as your hype climbs."
            ),
            category="Open World & Action",
            status="playable",
            route="/games/neon-bay",
            accent_color="#a855f7",
            badge_text="Play Now",
            illustration_key="neon-bay",
        ),
    ]
    for game in default_games:
        registry.register(game)
    return registry
