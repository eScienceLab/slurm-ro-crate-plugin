export const moduleProperties = `
    {
      ?id sch:applicationCategory "module" .
      ?id sch:name ?name__id .
      BIND(?name__id AS ?name__name)
      BIND(?name__id AS ?name__prefLabel)
      BIND(?id as ?uri__id)
      BIND(?id as ?uri__prefLabel)
      BIND(CONCAT("/modules/page/", ENCODE_FOR_URI(STR(?id))) AS ?name__dataProviderUrl)
      OPTIONAL {
        ?id sch:version ?version__id .
        BIND(?version__id AS ?version__version)
        BIND(?version__id AS ?version__prefLabel)
      }
      {
        SELECT ?id (COUNT(DISTINCT ?job) AS ?usageCount__id) WHERE {
          ?job sch:instrument ?id .
        } GROUP BY ?id
      }
      BIND(?usageCount__id AS ?usageCount__usageCount)
      BIND(?usageCount__id AS ?usageCount__prefLabel)
      OPTIONAL {
        SELECT DISTINCT ?id ?usedBy__id WHERE {
          ?job sch:instrument ?id ;
               sch:agent ?usedBy__id .
        }
      }
      BIND(?usedBy__id AS ?usedBy__prefLabel)
      BIND(CONCAT("/users/page/", ENCODE_FOR_URI(STR(?usedBy__id))) AS ?usedBy__dataProviderUrl)
    }
`
