export const jobProperties = `
    {
      ?id sch:identifier ?identifier__id .
      BIND(?identifier__id AS ?identifier__identifier)
      BIND(?identifier__id AS ?identifier__prefLabel)
      BIND(?id as ?uri__id)
      BIND(?id as ?uri__identifier)
      BIND(?id as ?uri__prefLabel)
      OPTIONAL { ?id sch:name ?name__id . BIND(?name__id AS ?name__name) BIND(?name__id AS ?name__prefLabel) }
      OPTIONAL { ?id sch:startTime ?startTime__id . BIND(?startTime__id AS ?startTime__startTime) BIND(?startTime__id AS ?startTime__prefLabel) }
      OPTIONAL { ?id sch:endTime ?endTime__id . BIND(?endTime__id AS ?endTime__endTime) BIND(?endTime__id AS ?endTime__prefLabel) }
    }
`
