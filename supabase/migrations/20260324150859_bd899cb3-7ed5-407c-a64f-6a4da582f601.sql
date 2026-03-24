UPDATE master_contacts 
SET tags = array_append(
  array_remove(tags, 'israeli_banks_csr'), 
  'israeli_banks_csr'
)
WHERE id IN (
  '1a403c22-2743-41a4-b783-e192c3249210',  -- דב קוטלר - Bank Hapoalim
  '707a1da7-843b-40d0-a6cf-a8872235cabd',  -- Lotem Bachar - Bank Hapoalim
  '66ba67c1-f054-4338-94c2-06cc63567f7c',  -- ליהי פרוסט - Bank Leumi
  '2af4b4f0-cb88-441b-a37b-c72c23a2fde3',  -- Adi Miler - Bank Leumi
  '417563b5-a267-42a6-a460-ce1363c76475',  -- Hadar Manor - Bank Leumi
  '51c80e83-aff0-44ad-88f6-c155229b2282',  -- Tamir Lazarov - Bank of Jerusalem
  '2a331442-0ddb-483c-9cc9-7e98fe280fd3',  -- Shlomit Stern Elbaz - Bank Yahav
  '30662a4c-a098-4bf5-92d6-d7392a37c548',  -- ESG Contact - FIBI
  '3a9d108c-dfef-467f-9f6f-dd1430fdae18',  -- Nofar Wallach - Discount Bank
  '95f111b8-db52-4443-8eea-42771bf1e916',  -- CSR Contact - Mercantile Discount
  'f20c85a6-c727-46aa-a079-36392eceb7b7'   -- Meital Haroush - Mizrahi Tefahot
)