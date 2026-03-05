import './App.css'

import teamsData from './CollegeBasketballTeams.json'

type Team = {
    school: string
    mascot: string
    city: string
    state: string
}


function normalizeTeam(raw: any): Team {
    return {
        school: raw.school ?? raw.School ?? raw.SchoolName ?? 'Unknown School',
        mascot: raw.name ?? raw.mascot ?? raw.Mascot ?? raw.MascotName ?? 'Unknown Mascot',
        city: raw.city ?? raw.City ?? 'Unknown City',
        state: raw.state ?? raw.State ?? 'Unknown State',
    }
}

// heading component
function Heading() {
    return (
        <header className="heading">
            <h1>NCAA Basketball Teams</h1>
            <p>Browse all colleges in NCAA Basketball (school, mascot, and location).</p>
        </header>
    )
}

// team card component
function TeamCard({ team }: { team: Team }) {
    return (
        <article className="team-card">
            <h2 className="team-school">{team.school}</h2>
            <p className="team-mascot">
                <strong>Mascot:</strong> {team.mascot}
            </p>
            <p className="team-location">
                <strong>Location:</strong> {team.city}, {team.state}
            </p>
        </article>
    )
}

// list of team cards component
function TeamList({ teams }: { teams: Team[] }) {
    return (
        <section className="team-list">
            {teams.map((t) => (
                <TeamCard key={`${t.school}-${t.city}-${t.state}`} team={t} />
            ))}
        </section>
    )
}

function App() {
    // this is to conver whatever shape the JSON is into a clean Team[] we can render.
    const rawTeams = Array.isArray((teamsData as any).teams) ? (teamsData as any).teams : []

    const teams: Team[] = rawTeams.map(normalizeTeam)

    return (
        <main className="app">
            <Heading />
            <TeamList teams={teams} />
        </main>
    )
}

export default App