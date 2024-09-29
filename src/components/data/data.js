export const data = {
  'in-domain':
    {
      'id': 'in-domain',
      'домен': [],
      'логин': [],
      'a-запись': [],
      'ns-записи': [],
      'ssl': [],
      'блок-лист': [],
      // 'aux': [],
    },
  'out-domain':
    {
      'id': 'out-domain',
      'домен': [],
      'логин': [],
      'a-запись': [],
      'ns-записи': [],
      'ssl': [],
      'блок-лист': [],
      // 'aux': [],
    },
  'in-site':
    {
      'id': 'in-site',
      'директория': [],
      'cms': [],
      'база данных': [],
      // 'вложенность': [],
      'размер': [],
      'php / cgi': [],
      'конфиг бд': [],
      'структура': [
        {'Снаружи': 
          []
        },
        {'Внутри': 
          []
        },
      ],
      'директивы': [],
    },
  'out-site':
  {
    'id': 'out-site',
    'директория': [],
    'cms': [],
    'база данных': [],
    // 'вложенность': [],
    'размер': [],
    'php / cgi': [],
    'конфиг бд': [],
    'структура': [
      {'Снаружи': 
        []
      },
      {'Внутри': 
        []
      },
    ],
    'директивы': [],
  },
}

export const dataFull = {
'in-domain':
    {
      'домен': ['lixit.ru'],
      'логин': ['doberman24'],
      'a-запись': ['168.041.202.198'],
      'ns-записи': ['ns1.beget.com.', 'ns1.beget.pro.', 'ns2.beget.com.', 'ns2.beget.pro.'],
      'ssl': ['Есть'],
      'блок-лист': ['В черном списке'],
    },
  'out-domain':
    {
      'домен': ['te-suto.ru'],
      'логин': ['dbrmn24vps'],
      'a-запись': ['213.139.208.83'],
      'ns-записи': ['ns1.beget.com.', 'ns2.beget.com.'],
      'ssl': ['Нет'],
      'блок-лист': ['Нет'],
    },
  'in-site':
    {
      'директория': ['/home/d/doberman24/lixit.ru/public_html'],
      'cms': ['Нет'],
      'база данных': ['Нет'],
      'вложенность': ['Нормальная'],
      'размер': ['253M'],
      'php / cgi': ['7.4 / Нет'],
      'конфиг бд': ['Нет'],
      'структура': [
        {'Внутри': 
          ['static', 'asset-manifest.json', 'index.html', 'manifest.json', 'robots.txt']
        },
        {'Снаружи': 
          ['build', 'node_modules', 'public', 'server', 'src', '.htaccess', 'package.json', 'package-lock.json', 'public_html', 'README.md', 'tailwind.config.js']
        },
      ],
      'директивы': ['Нет'],
    },
  'out-site':
    {
      'директория': ['/home/d/doberman24/lixit.ru/public_html'],
      'cms': ['Wordpress'],
      'база данных': ['doberman24_wpsd3', 'xIb6KU7f'],
      'вложенность': ['Нормальная'],
      'размер': ['2.6G'],
      'php / cgi': ['8.1 / Нет'],
      'конфиг бд': ['./wp-config.php'],
      'структура': [
        {'Внутри': 
          ['Wordpress']
        },
        {'Снаружи': 
          ['dump.sql.tar.gz', 'public_html']
        },
      ],
      'директивы': ['Нет'],
    },
}

export const dataFullTmp = {
  'in-domain':
      {
        'домен': ['lixit'],
        'логин': ['dober'],
        'a-запись': ['168'],
        'ns-записи': ['.beget.pro.', 'ns2.beget.com.', 'ns2.beget.pro.'],
        'ssl': ['Есть'],
        'блок-лист': ['Нет'],
      },
    'out-domain':
      {
        'домен': ['te-s.ru'],
        'логин': ['dbrm'],
        'a-запись': ['2.83'],
        'ns-записи': ['ns1.beget.com.', 'ns2.beget.com.'],
        'ssl': ['Нет'],
        'блок-лист': ['Нет'],
      },
    'in-site':
      {
        'директория': ['/home/d/doberman24/lixit.ru/public_html'],
        'cms': ['Нет'],
        'база данных': ['Нет'],
        'вложенность': ['Нормальная'],
        'размер': ['253M'],
        'php / cgi': ['7.4 / Нет'],
        'конфиг бд': ['Нет'],
        'структура': [
          {'Внутри': 
            ['static', 'asset-manifest.json', 'index.html', 'manifest.json', 'robots.txt']
          },
          {'Снаружи': 
            ['build', 'node_modules', 'public', 'server', 'src', '.htaccess', 'package.json', 'package-lock.json', 'public_html', 'README.md', 'tailwind.config.js']
          },
        ],
        'директивы': ['Нет'],
      },
    'out-site':
      {
        'директория': ['/home/d/doberman24/lixit.ru/public_html'],
        'cms': ['Wordpress'],
        'база данных': ['doberman24_wpsd3', 'xIb6KU7f'],
        'вложенность': ['Нормальная'],
        'размер': ['2.6G'],
        'php / cgi': ['8.1 / Нет'],
        'конфиг бд': ['./wp-config.php'],
        'структура': [
          {'Внутри': 
            ['Wordpress']
          },
          {'Снаружи': 
            ['dump.sql.tar.gz', 'public_html']
          },
        ],
        'директивы': ['Нет'],
      },
  }