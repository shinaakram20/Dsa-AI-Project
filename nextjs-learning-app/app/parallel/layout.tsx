export default function Layout({ children, team, analytics }: {
  children: React.ReactNode
  team: React.ReactNode
  analytics: React.ReactNode
}) {
  return (
    <>
      {children}
      <div className="grid">
        {team}
        {analytics}
      </div>
    </>
  )
}
