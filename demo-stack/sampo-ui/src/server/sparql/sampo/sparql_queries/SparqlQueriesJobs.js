export const jobProperties = `
    {
      ?id sch:identifier ?identifier__id .
      BIND(?identifier__id AS ?identifier__identifier)
      BIND(?identifier__id AS ?identifier__prefLabel)
      BIND(?id as ?uri__id)
      BIND(?id as ?uri__identifier)
      BIND(?id as ?uri__prefLabel)
      BIND(CONCAT("/jobs/page/", ENCODE_FOR_URI(STR(?id))) AS ?name__dataProviderUrl)
      OPTIONAL { ?id sch:name ?name__id . BIND(?name__id AS ?name__name) BIND(?name__id AS ?name__prefLabel) }
      OPTIONAL { ?id sch:startTime ?startTime__id . BIND(?startTime__id AS ?startTime__startTime) BIND(?startTime__id AS ?startTime__prefLabel) }
      OPTIONAL { ?id sch:endTime ?endTime__id . BIND(?endTime__id AS ?endTime__endTime) BIND(?endTime__id AS ?endTime__prefLabel) }
      OPTIONAL {
        ?id sch:agent ?runBy__id .
      }
      BIND(?runBy__id AS ?runBy__prefLabel)
      BIND(CONCAT("/users/page/", ENCODE_FOR_URI(STR(?runBy__id))) AS ?runBy__dataProviderUrl)
      OPTIONAL {
        ?id sch:instrument ?modulesUsed__id .
        ?modulesUsed__id sch:applicationCategory "module" .
      }
      BIND(?modulesUsed__id AS ?modulesUsed__prefLabel)
      BIND(CONCAT("/modules/page/", ENCODE_FOR_URI(STR(?modulesUsed__id))) AS ?modulesUsed__dataProviderUrl)
      OPTIONAL {
        ?id sch:instrument ?executablesUsed__id .
        ?executablesUsed__id sch:applicationCategory "executable" .
      }
      BIND(?executablesUsed__id AS ?executablesUsed__prefLabel)
      BIND(CONCAT("/executables/page/", ENCODE_FOR_URI(STR(?executablesUsed__id))) AS ?executablesUsed__dataProviderUrl)
    }
`
