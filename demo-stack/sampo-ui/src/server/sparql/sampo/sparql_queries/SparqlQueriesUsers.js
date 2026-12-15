export const userProperties = `
    {
      ?id sch:identifier ?identifier__id .
      BIND(?identifier__id AS ?identifier__identifier)
      BIND(?identifier__id AS ?identifier__prefLabel)
      BIND(?id as ?uri__id)
      BIND(?id as ?uri__prefLabel)
      {
        SELECT ?id (COUNT(DISTINCT ?job) AS ?jobCount__id) WHERE {
          ?job sch:agent ?id .
        } GROUP BY ?id
      }
      BIND(CONCAT("/users/page/", ENCODE_FOR_URI(STR(?id))) AS ?identifier__dataProviderUrl)
      BIND(?jobCount__id AS ?jobCount__jobCount)
      BIND(?jobCount__id AS ?jobCount__prefLabel)
      OPTIONAL {
        SELECT DISTINCT ?id ?modulesUsed__id WHERE {
          ?job sch:agent ?id ;
               sch:instrument ?modulesUsed__id .
          ?modulesUsed__id sch:applicationCategory "module" .
        }
      }
      BIND(?modulesUsed__id AS ?modulesUsed__prefLabel)
      BIND(CONCAT("/modules/page/", ENCODE_FOR_URI(STR(?modulesUsed__id))) AS ?modulesUsed__dataProviderUrl)
      OPTIONAL {
        SELECT DISTINCT ?id ?executablesUsed__id WHERE {
          ?job sch:agent ?id ;
               sch:instrument ?executablesUsed__id .
          ?executablesUsed__id sch:applicationCategory "executable" .
        }
      }
      BIND(?executablesUsed__id AS ?executablesUsed__prefLabel)
      BIND(CONCAT("/executables/page/", ENCODE_FOR_URI(STR(?executablesUsed__id))) AS ?executablesUsed__dataProviderUrl)
    }
`
